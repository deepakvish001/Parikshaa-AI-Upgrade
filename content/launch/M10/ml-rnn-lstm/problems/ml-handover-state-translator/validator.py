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


def reals(n, top):
    row = line().split()
    need(len(row) == n and all(abs(float(x)) <= top for x in row), "%d numbers from -%d to %d" % (n, top, top))


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    N, S, M, H = ints(4, 1, 400)
    need(S <= 60 and M <= 60 and H <= 80, "S, M and H are in their limits")
    P, D, K, G, go = ints(5, 0, 60)
    need(min(P, D, K, G) >= 1 and D <= 8 and G <= 8 and go < K, "P, D, K, G and go are in their limits")
    total += N * (S + M)
    ints(N, 1, S)
    ints(N, 1, M)
    for _ in range(N):
        ints(S, 0, P - 1)
    for _ in range(N):
        ints(M, 0, K - 1)
    for _ in range(N):
        ints(M, 0, 1)
    for rows, cols in ((P, D), (D, H), (H, H), (1, H), (K, G), (G, H), (H, H), (1, H), (H, K), (1, K)):
        for _ in range(rows):
            reals(cols, 10)
need(total <= 60000, "the sum of N*(S + M) is at most 60000")

need(AT == len(DATA), "extra lines at the end")
