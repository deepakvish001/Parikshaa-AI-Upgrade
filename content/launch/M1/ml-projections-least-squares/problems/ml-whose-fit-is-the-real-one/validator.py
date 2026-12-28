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
total = claims = 0
for _ in range(t):
    m, n, k = ints(3, 1, 2000)
    need(n <= 6, "n is at most 6")
    total += m
    claims += k
    rows = []
    for _ in range(m):
        row = [float(x) for x in line().split()]
        need(len(row) == n + 1 and all(-1000 <= x <= 1000 for x in row[:n]) and abs(row[n]) <= 100000, "n measures and y in range")
        rows.append(row)
    cols = list(zip(*rows))
    yy = sum(v * v for v in cols[n])
    need(yy > 0, "some y is not 0")
    G = [[sum(a * b for a, b in zip(cols[i], cols[j])) for j in range(n + 1)] for i in range(n)]
    for _ in range(k):
        c = [float(x) for x in line().split()]
        need(len(c) == n and all(abs(x) <= 100000 for x in c), "n weights in range")
        r = max([0.0] + [(G[j][n] - sum(G[j][z] * c[z] for z in range(n))) ** 2 / G[j][j] / yy for j in range(n) if G[j][j] > 0])
        need(r <= 1e-11 or r >= 1e-7, "a claim is too close to the limit")
need(total <= 2000 and claims <= 2000, "the sums of m and k are at most 2000")

need(AT == len(DATA), "extra lines at the end")
