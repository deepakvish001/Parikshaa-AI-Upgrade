import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, top, kind = A[1], A[2], A[3]
def prices():
    if kind == "cheapadd":
        return (rng.randint(5, 20), 1, rng.randint(1, 5), rng.randint(1, 5))
    if kind == "dearvan":
        return (1, 1, rng.randint(1, 30), rng.randint(1, 30))
    if kind == "equal":
        v = rng.randint(1, 10**6)
        return (v, v, v, v)
    if kind == "bigprice":
        return tuple(rng.randint(900000, 10**6) if i else 10**6 for i in range(4))
    if kind == "dearthird":
        return (rng.randint(1, 5), rng.randint(1, 5), rng.randint(1, 5), rng.randint(40, 90))
    return tuple(rng.randint(1, 20) for _ in range(4))
print(q)
a = prices()
b = prices()
print(*a)
print(*b)
pool = [rng.randint(0, top) for _ in range(max(1, q // 3))]
for i in range(q):
    n = rng.choice(pool) if kind == "shared" else rng.randint(0, top)
    if kind in ("maxn", "bigprice", "cheapadd") and top > 1000:
        n = top - i
    print(rng.randint(1, 2), n)
