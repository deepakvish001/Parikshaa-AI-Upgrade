import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def num():
    if kind == "small":
        return rng.choice((0, 1, 5, 10, 11, 100, 102, 5307))
    if kind == "big":
        return rng.randint(999999000, 999999999)
    if kind == "full":
        return 999999999
    if kind == "tens":
        return 10 ** rng.randint(0, 9)
    if kind == "single":
        return rng.randint(0, 9)
    return rng.randint(0, 10 ** rng.randint(1, 9))
print(n, q)
print(*[num() for _ in range(n)])
for k in range(q):
    t = rng.choice((1, 1, 2, 3, 3))
    if kind == "full":
        t = 1 if k % 25 == 3 else 3
    if kind == "set":
        t = rng.choice((1, 2, 2, 3))
    if k == q - 1:
        t = 3
    if t == 2:
        print(2, rng.randint(1, n), num())
        continue
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("full", "big") or rng.random() < 0.3:
        l, r = 1 + rng.randint(0, min(3, n - 1)), n
        l = min(l, r)
    print(t, l, r)
