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
t = ints(1, 1, 40)[0]
for _ in range(t):
    n, d, k, m = ints(4, 1, 300)
    need(d <= 32 and k <= 20 and m <= 6, "sizes")
    s, cap = (float(x) for x in line().split())
    need(-5 <= s <= 10 and 1 <= cap <= 10000, "s and cap")
    ints(n, 0, n - 1)
    rows = []
    for _ in range(2 * n + k * m):
        row = [float(x) for x in line().split()]
        need(len(row) == d and all(-1000 <= x <= 1000 for x in row), "d numbers from -1000 to 1000")
        size = math.sqrt(sum(x * x for x in row))
        need(size > 0, "no zero vector")
        rows.append([x / size for x in row])
    rows = rows[2 * n:]
    for g in range(k):
        mean = [sum(c) / m for c in zip(*rows[g * m:(g + 1) * m])]
        need(math.sqrt(sum(x * x for x in mean)) >= 0.001, "the mean of a crop must not vanish")

need(AT == len(DATA), "extra lines at the end")
