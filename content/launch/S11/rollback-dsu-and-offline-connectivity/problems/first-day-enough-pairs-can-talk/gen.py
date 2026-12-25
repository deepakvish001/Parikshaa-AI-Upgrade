import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
names = list(range(1, n + 1))
rng.shuffle(names)
def room():
    return rng.randint(1, n)
def pairsof(k):
    return k * (k - 1) // 2
full = pairsof(n)
tubes = []
P = 1
if kind == "path":
    tubes = [(names[i % max(1, n - 1)], names[min(n - 1, i % max(1, n - 1) + 1)]) for i in range(m)]
    P = max(1, pairsof(min(n, m // 2 + 1)))
elif kind == "pathfull":
    tubes = [(names[i], names[i + 1]) for i in range(min(m, n - 1))]
    rng.shuffle(tubes)
    P = max(1, pairsof(len(tubes) + 1))
elif kind == "star":
    tubes = [(names[0], names[1 + i % max(1, n - 1)] if n > 1 else names[0]) for i in range(m)]
    P = max(1, pairsof(min(n, m // 2 + 1)))
elif kind == "deep":
    k = min(n - 1, m // 2)
    tubes = [(names[i + 1], names[i]) for i in range(k)]
    tubes += [(names[0], names[0])] * (m - k)
    P = max(1, pairsof(k + 1))
elif kind == "early":
    k = min(n - 1, m // 2)
    tubes = [(names[0], names[0])] * (m - k)
    tubes += [(names[i], names[i + 1]) for i in range(k)]
    P = max(1, pairsof(k // 2 + 1))
else:
    tubes = [(room(), room()) for _ in range(m)]
    if kind == "one":
        P = 1
    elif kind == "all":
        P = max(1, full)
    elif kind == "over":
        P = full + 1
    elif kind == "half":
        P = max(1, full // 2)
    elif kind == "pairs2":
        tubes = [(names[rng.randrange(min(n, 4))], names[rng.randrange(min(n, 4))]) for _ in range(m)]
        P = rng.choice((1, 2, 3, 6))
    else:
        P = rng.randint(1, max(1, min(full, 4 * m)))
print(n, len(tubes), P)
for u, v in tubes:
    print(u, v)
