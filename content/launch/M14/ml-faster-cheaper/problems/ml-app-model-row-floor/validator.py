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
total = given = 0
for _ in range(t):
    m, n, b, keep, r = ints(5, 0, 160000)
    need(1 <= m <= 400 and 1 <= n <= 400 and 1 <= b <= 500, "the sizes are in range")
    need(r <= n and max(1, m * r) <= keep <= m * n, "keep leaves room for the safe weights")
    total += m * n
    given += b * n
    for i in range(m + b):
        row = [float(v) for v in line().split()]
        need(len(row) == n, "n numbers in a row")
        need(all(-10 < v < 10 for v in row) if i < m else all(-5 <= v <= 5 for v in row), "the values are in range")
need(total <= 160000 and given <= 200000, "the sums of m times n and of b times n are within their limits")

need(AT == len(DATA), "extra lines at the end")
