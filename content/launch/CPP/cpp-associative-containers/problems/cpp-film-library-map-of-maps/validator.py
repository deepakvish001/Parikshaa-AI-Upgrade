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


q, = ints(1, 1, 60000)
for _ in range(q):
    w = line().split()
    need(w and w[0] in ("1", "2", "3", "4"), "bad kind")
    need(len(w) == {"1": 4, "2": 3, "3": 2, "4": 1}[w[0]], "wrong number of words")
    for s in w[1:3]:
        need(1 <= len(s) <= 10 and s.isalpha() and s.islower(), "bad word")
    if w[0] == "1":
        need(w[3].isdigit() and 1 <= int(w[3]) <= 1000, "bad copies")

need(AT == len(DATA), "extra lines at the end")
