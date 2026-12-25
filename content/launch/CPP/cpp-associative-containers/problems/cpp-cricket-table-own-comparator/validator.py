import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


m, q = ints(2, 0)
need(m <= 1000 and 1 <= q <= 40000, "m or q out of range")
def nm(s):
    need(1 <= len(s) <= 8 and s.isalnum() and s == s.lower(), "bad name")
seen = set()
for _ in range(m):
    w = line().split()
    need(len(w) == 3, "a team needs three values")
    nm(w[0])
    need(w[0] not in seen, "name repeated")
    seen.add(w[0])
    need(0 <= int(w[1]) <= 100000 and -10**8 <= int(w[2]) <= 10**8, "team out of range")
for _ in range(q):
    w = line().split()
    need(len(w) >= 1 and w[0] in ("1", "2", "3"), "bad kind")
    need(len(w) == {"1": 4, "2": 2, "3": 1}[w[0]], "wrong number of values")
    if w[0] == "1":
        nm(w[1])
        need(0 <= int(w[2]) <= 2 and -5000 <= int(w[3]) <= 5000, "match out of range")
    if w[0] == "2":
        need(1 <= int(w[1]) <= 5, "bad k")

need(AT == len(DATA), "extra lines at the end")
