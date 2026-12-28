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


def reals(count, lo, hi):
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(lo <= v <= hi for v in row), "a row of numbers in range")
    return row


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    n, d, m, eps, a = reals(5, 0.01, 300)
    need(n == int(n) and d == int(d) and m == int(m), "n, d and m are whole numbers")
    n, d, m = int(n), int(d), int(m)
    need(n >= 1 and 1 <= d <= 10 and 1 <= m <= 20 and eps < 80 and 0.1 <= a <= 10, "sizes in range")
    total += n * d * m
    levels = reals(m, 0.01, 80)
    need(all(p > q for p, q in zip(levels, levels[1:] + [eps])), "levels fall strictly and stay above eps")
    reals(d, -300, 300)
    S = [reals(d, -300, 300) for _ in range(d)]
    need(all(S[i][j] == S[j][i] for i in range(d) for j in range(d)), "S is symmetric")
    C = [[S[i][j] + (1e-6 if i == j else 0) for j in range(d)] for i in range(d)]
    for p in range(d):
        need(C[p][p] > 0, "S has no negative eigenvalue")
        for i in range(p + 1, d):
            f = C[i][p] / C[p][p]
            C[i] = [u - f * v for u, v in zip(C[i], C[p])]
    for _ in range(n + d + 1 + (m - 1) * n):
        reals(d, -300, 300)
need(total <= 60000, "the sum of n * d * m is at most 60000")

need(AT == len(DATA), "extra lines at the end")
