import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
big = 10**9
if kind == "small":
    d = arr(n, 1, 6)
elif kind == "equal":
    d = [5] * n
elif kind == "big":
    d = [big - rng.randint(0, 3) for _ in range(n)]
elif kind == "peaks":
    d = [rng.choice([10, 11]) if i % 7 == 3 else rng.randint(1, 8) for i in range(n)]
elif kind == "traps":
    d = [[6, 10, 6, 1][i % 4] + rng.randint(0, 1) for i in range(n)]
else:
    d = [rng.randint(1, big) for _ in range(n)]
print(n, q)
print(*d)
for j in range(q):
    if j < q - 1 and rng.random() < 0.3:
        x = rng.choice(d)
        if kind == "rand":
            x = rng.randint(1, big)
        print(1, rng.randint(1, n), x, 0)
        continue
    k = rng.randint(1, 3)
    if n > 100 and kind != "rand" and j % 2 == 0:
        l, r = rng.randint(1, n // 100), rng.randint(n - n // 100, n)
        k = 3
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n if rng.random() < 0.5 else min(n, l + 6))
    print(2, l, r, k)
