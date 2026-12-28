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
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "d M K q")
    d, M, K, q = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= d <= 8 and 2 <= M <= 400 and M % 2 == 0 and 1 <= K <= 200 and 0 <= q <= 10, "sizes in range")
    reals(d, -100, 100)
    reals(d, -100, 100)
    A, B, X = ([reals(d, -100, 100) for _ in range(d)] for _ in range(3))
    need(all(abs(S[i][j] - S[j][i]) < 1e-9 for S in (A, B) for i in range(d) for j in range(d)), "covariances are symmetric")
    for s in range(21):
        u = s / 20
        C = [[(1 - u) ** 2 * A[i][j] + u * (1 - u) * (X[i][j] + X[j][i]) + u * u * B[i][j] for j in range(d)] for i in range(d)]
        for p in range(d):
            need(C[p][p] > 1e-3, "the place on the road has a covariance that can be inverted")
            for i in range(p + 1, d):
                f = C[i][p] / C[p][p]
                C[i] = [a - f * b for a, b in zip(C[i], C[p])]

need(AT == len(DATA), "extra lines at the end")
