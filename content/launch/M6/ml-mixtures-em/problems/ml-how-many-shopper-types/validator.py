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

t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d, m = ints(3, 1, 1000000)
    need(d <= 1000 and m <= 20000, "d is at most 1000 and m at most 20000")
    total += m
    values = []
    for _ in range(m):
        row = line().split()
        need(len(row) == 3 and row[0] in ("spherical", "diag", "tied", "full"), "a shape, k and the log-likelihood")
        k, fit = int(row[1]), float(row[2])
        need(1 <= k <= 200 and -1000000 <= fit <= 1000000, "k and the log-likelihood in range")
        half = d * (d + 1) // 2
        p = k - 1 + k * d + {"spherical": k, "diag": k * d, "tied": half, "full": k * half}[row[0]]
        values.append(p * math.log(n) - 2 * fit)
    low = min(values)
    need(all(v == low or v - low > 0.00001 for v in values), "no BIC almost equal to the smallest")
need(total <= 20000, "the sum of m is at most 20000")

need(AT == len(DATA), "extra lines at the end")
