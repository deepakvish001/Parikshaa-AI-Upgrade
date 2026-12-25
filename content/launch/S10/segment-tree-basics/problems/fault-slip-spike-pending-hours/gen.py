import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10**9
def one():
    r = rng.random()
    if kind == "big":
        return big - rng.randint(0, 5) if r < 0.93 else -rng.randint(1, 3)
    if kind == "pushes":
        return rng.randint(1, big) if r < 0.97 else -rng.randint(1, max(1, n // 50))
    if kind == "takes":
        return -rng.randint(big - 9, big) if r < 0.45 else rng.randint(1, 9)
    if kind == "single":
        return rng.randint(1, 100) if r < 0.55 else -1
    if kind == "mixed":
        return rng.randint(1, big) if r < 0.6 else -rng.randint(1, 3)
    if r < 0.15:
        return 0
    return rng.randint(1, 9) if r < 0.65 else -rng.randint(1, 4)
d = [one() for _ in range(n)]
if kind == "saw":
    d = [rng.randint(1, big) if i % 64 < 40 else -1 for i in range(n)]
if kind == "halves":
    d = [rng.randint(1, big) if i < n // 2 else (-1 if i % 2 else 0) for i in range(n)]
print(n, q)
print(*d)
for j in range(q):
    if j < q - 1 and rng.random() < 0.3:
        x = one()
        if kind in ("saw", "halves"):
            x = rng.choice(d)
        print(1, rng.randint(1, n), x)
        continue
    if n > 100 and j % 2 == 0:
        l, r = rng.randint(1, n // 100), rng.randint(n - n // 100, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n if rng.random() < 0.7 else min(n, l + 5))
    print(2, l, r)
