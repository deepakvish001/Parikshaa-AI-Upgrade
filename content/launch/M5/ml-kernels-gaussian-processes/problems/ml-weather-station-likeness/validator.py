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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    h = line().split()
    need(len(h) == 7 and h[3] in ("poly", "rbf"), "n, m, d, kind, gamma, c, degree")
    n, m, d, p = int(h[0]), int(h[1]), int(h[2]), int(h[6])
    need(1 <= n <= 3000 and 1 <= m <= 3000 and 1 <= d <= 8 and 1 <= p <= 4, "a size is out of range")
    need(0.0001 <= float(h[4]) <= 1 and 0 <= float(h[5]) <= 10, "gamma or c out of range")
    total += n * m
    for _ in range(n + m):
        row = line().split()
        need(len(row) == d and all(-1000 <= float(v) <= 1000 for v in row), "d readings from -1000 to 1000")
need(total <= 7500000, "the sum of n * m is at most 7500000")

need(AT == len(DATA), "extra lines at the end")
