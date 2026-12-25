import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 2 * 10**9
small = n <= 12
lim = 15 if small else big
a = arr(n, -lim, lim)
if kind == "equal":
    a = [rng.randint(-lim, lim)] * n
elif kind == "cluster":
    mid = rng.randint(-lim // 2, lim // 2)
    width = max(2, lim // 8)
    a = [mid + rng.randint(-width // 4, width // 4) for _ in range(n)]
    k = min(n, rng.randint(1, 4))
    for i in rng.sample(range(n), k):
        a[i] = rng.choice([-1, 1]) * rng.randint(lim // 2, lim)
elif kind == "split":
    k = rng.randint(0, 3)
    a = arr(n, -max(1, lim // 10), max(1, lim // 10))
    spots = rng.sample(range(n), min(n, 3))
    for j, i in enumerate(spots):
        a[i] = -rng.randint(lim // 2, lim) if j < k else rng.randint(lim // 2, lim)
elif kind == "ends":
    a = [rng.choice([-lim, lim]) for _ in range(n)]
elif kind == "two":
    a = [rng.choice([rng.randint(-lim, -lim + 2), rng.randint(lim - 2, lim)]) for _ in range(n)]
elif kind == "line":
    step = max(1, lim // max(1, n))
    a = [-lim + step * i for i in range(n)]
    rng.shuffle(a)
print(n)
print(*a)
