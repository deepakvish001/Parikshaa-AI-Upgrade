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


r, c, q = ints(3, 1)
need(r <= 200 and c <= 200 and q <= 2000, "a size is too large")
for _ in range(r):
    ints(c, 0, 1000)
for _ in range(q):
    p = [int(x) for x in line().split()]
    need(len(p) >= 2 and p[0] in (1, 2, 3, 4) and p[1] >= 0, "bad query")
    need(len(p) == (4 if p[0] == 1 else 2), "wrong count")
    need(p[1] < {1: r, 2: r, 3: c, 4: r * c}[p[0]], "out of range")
    if p[0] == 1:
        need(0 <= p[2] < c and 0 <= p[3] <= 1000, "bad add")

need(AT == len(DATA), "extra lines at the end")
