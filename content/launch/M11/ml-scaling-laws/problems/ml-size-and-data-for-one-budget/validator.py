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
    row = line().split()
    need(len(row) == 7, "seven numbers")
    E, P, a, Q, b, C = [float(x) for x in row[:6]]
    m = int(row[6])
    need(0 <= E <= 10 and 0.01 <= P <= 1e6 and 0.01 <= Q <= 1e6, "E, A and B in range")
    need(0.05 <= a <= 1 and 0.05 <= b <= 1 and 1e12 <= C <= 1e30, "alpha, beta and C in range")
    ln = (math.log10(a * P / (b * Q)) + b * math.log10(C / 6)) / (a + b)
    ld = math.log10(C / 6) - ln
    need(2 <= ln <= 24 and 2 <= ld <= 24, "the best size and tokens are in range")
    need(1 <= m <= 20000, "m in range")
    total += m
    sizes = line().split()
    need(len(sizes) == m and all(100 <= float(x) <= 1e16 for x in sizes), "m sizes in range")
need(total <= 20000, "the sum of m is at most 20000")

need(AT == len(DATA), "extra lines at the end")
