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


P = 998244353
n, b, s = ints(3, 1, 20000)
need(b <= 3 and s <= n, "b or s is out of range")
B = range(1, b + 1)
M = []
for i in range(n):
    w = ints(2 * b, 0, 1000)
    need(w[b - 1] and w[b], "the hops to the neighbours need a weight")
    M.append([-w[j] if i - b + j >= 0 else 0 for j in range(b)] + [sum(w)] + [-w[b + j] if i + 1 + j < n else 0 for j in range(b)])
up, lo, pv = [], [], []
for i in range(n):
    r = M[i]
    need(r[b] % P, "a pivot is 0 modulo the prime")
    v = pow(r[b], P - 2, P)
    pv.append(v)
    up.append([0] + [r[b + u] * v % P for u in B])
    f = [0] * (b + 1)
    for t in B:
        if i + t < n:
            q = M[i + t]
            f[t] = q[b - t] * v % P
            for u in B:
                q[b - t + u] = (q[b - t + u] - f[t] * r[b + u]) % P
    lo.append(f)
Z = [[0] * (b + 1) for _ in range(b + 1)]
for i in range(n - 1, -1, -1):
    Z = [[0] * (b + 1)] + [[0] + z[:b] for z in Z[:b]]
    for v in B:
        Z[0][v] = -sum(up[i][u] * Z[u][v] for u in B) % P
        Z[v][0] = -sum(lo[i][u] * Z[v][u] for u in B) % P
    Z[0][0] = (pv[i] - sum(up[i][u] * Z[u][0] for u in B)) % P
    need(Z[0][0], "a diagonal entry of the inverse is 0 modulo the prime")

need(AT == len(DATA), "extra lines at the end")
