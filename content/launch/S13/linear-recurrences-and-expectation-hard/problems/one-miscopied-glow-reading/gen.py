import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


P = 998244353
kind, k, r, where = A[1], A[2], A[3], A[4]
L = 6 * k
if kind == "zero":
    g = [0] * L
elif kind == "flip":
    # one value in k hours; the wrong one at place k + 1 changes the ratio q into -q
    q, first = rng.randint(2, 9), rng.randint(1, 9)
    g = [first * pow(q, i // k, P) % P if i % k == 0 else 0 for i in range(L)]
else:
    top = 3 if kind == "tiny" else P - 1
    c = arr(r, 0, top)
    c[-1] = rng.randint(1, top)
    g = arr(r, 0, top)
    if kind == "pulse":
        # zeros, then one reading that is not 0
        g = [0] * (r - 1) + [rng.randint(1, P - 1)]
    elif kind == "period":
        c = [0] * (r - 1) + [1]
        g = arr(r, 0, 4)
    elif kind == "sparse":
        c = [x if rng.random() < 0.2 else 0 for x in c[:-1]] + c[-1:]
    if not any(g):
        g[0] = 1
    for n in range(r, L):
        g.append(sum(map(int.__mul__, c, reversed(g[n - r : n]))) % P)
spots = {
    "first": [0], "last": [L - 1], "early": range(0, k), "left": range(0, 3 * k), "right": range(3 * k, L),
    "middle": [3 * k - 1, 3 * k], "any": range(L), "late": range(5 * k, L), "at": [k],
}
if where != "none":
    e = rng.choice(list(spots[where]))
    if kind == "flip" and where == "at":
        g[e] = P - g[e]
    elif kind in ("tiny", "period"):
        g[e] = (g[e] + rng.choice([1, P - 1])) % P
    else:
        g[e] = (g[e] + rng.randint(1, P - 1)) % P
print(k)
print(*g)
