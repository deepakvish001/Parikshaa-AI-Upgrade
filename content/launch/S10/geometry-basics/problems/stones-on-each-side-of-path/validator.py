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


import math
n, q = ints(2, 1, 20000)
need(3 <= n and q <= 15000, "n or q out of range")
p = [tuple(ints(2, -10**7, 10**7)) for i in range(n)]
winding = 0.0
for i in range(n):
    a, b, c = p[i - 2], p[i - 1], p[i]
    u = (b[0] - a[0], b[1] - a[1])
    v = (c[0] - b[0], c[1] - b[1])
    z = u[0] * v[1] - u[1] * v[0]
    need(z > 0, "not a strictly convex anticlockwise polygon")
    winding += math.atan2(z, u[0] * v[0] + u[1] * v[1])
need(abs(winding - 2 * math.pi) < 1e-6, "goes around more than once")
for _ in range(q):
    r = ints(4, -10**7, 10**7)
    need(r[:2] != r[2:], "A equals B")

need(AT == len(DATA), "extra lines at the end")
