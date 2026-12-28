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


t = ints(1, 1, 40)[0]
total = 0


def row_of(d, top):
    row = [float(v) for v in line().split()]
    need(len(row) == d and all(-top <= v <= top for v in row), "d numbers in range")
    return row


for _ in range(t):
    d, c, T, skip = ints(4, 0, 2000)
    need(1 <= d <= 8 and 1 <= c <= 1000 and skip < T, "d, c, T or skip is out of range")
    total += d * c * T
    row_of(d, 1000)
    L = [row_of(d, 1000) for _ in range(d)]
    need(all(L[i][j] == L[j][i] for i in range(d) for j in range(d)), "L is symmetric")
    G = [row[:] for row in L]
    for i in range(d):
        need(G[i][i] > 0.001, "L is positive definite")
        for r in range(i + 1, d):
            q = G[r][i] / G[i][i]
            G[r] = [u - q * v for u, v in zip(G[r], G[i])]
    for _ in range(c):
        row_of(d, 1000)
    for _ in range(T * c):
        row_of(d, 5)
need(total <= 60000, "the sum of T c d is at most 60000")

need(AT == len(DATA), "extra lines at the end")
