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


w, b, q = ints(3, 1)
need(w <= 200 and b <= 500 and q <= 40000, "size out of range")
def num(s, hi):
    need(s.isdigit() and 1 <= int(s) <= hi, "bad number")
for _ in range(q):
    p = line().split()
    need(p and p[0] in "ADTSNFW", "bad command")
    t = p[0]
    need(len(p) == {"A": 4, "T": 3, "S": 3}.get(t, 2), "bad length")
    num(p[1], w if t == "W" else 100000)
    if t == "A":
        need(1 <= len(p[2]) <= 11 and all("a" <= c <= "z" for c in p[2]), "bad name")
        num(p[3], w)
    if t == "T":
        num(p[2], w)
    if t == "S":
        num(p[2], 100000)

need(AT == len(DATA), "extra lines at the end")
