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
t = ints(1, 1, 30)[0]
for _ in range(t):
    a, b, c = line().split()
    n, d, T = int(a), int(b), float(c)
    need(2 <= n <= 400 and n % 2 == 0 and 1 <= d <= 32 and 0.001 <= T <= 10, "n, D, T")
    mate = ints(n, 0, n - 1)
    need(all(mate[mate[i]] == i and mate[i] != i for i in range(n)), "partners come in pairs")
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(-100 <= v <= 100 for v in row), "D numbers from -100 to 100")
        need(math.sqrt(sum(v * v for v in row)) >= 0.05, "a row must have length 0.05 or more")

need(AT == len(DATA), "extra lines at the end")
