import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 10**9
if kind == "tiny":
    s = rng.randint(0, 12)
    xs = rng.sample(range(13), n)
    ps = [rng.choice([0, 25, 50, 75, 100]) for _ in range(n)]
elif kind == "mirror":
    s = 10
    pool = [10 + d for d in range(1, 7)] + [10 - d for d in range(1, 7)]
    xs = rng.sample(pool, n)
    ps = [rng.randint(1, 99) for _ in range(n)]
elif kind == "sure":
    s = rng.randint(0, 30)
    xs = rng.sample(range(max(31, 2 * n)), n)
    ps = [100] * n
elif kind == "oneside":
    s = rng.choice([0, 20])
    xs = rng.sample(range(max(21, 2 * n)), n)
    ps = [rng.randint(0, 100) for _ in range(n)]
elif kind == "far":
    s = rng.randint(4 * 10**8, 6 * 10**8)
    xs = rng.sample(range(V + 1), n)
    ps = [rng.randint(0, 100) for _ in range(n)]
elif kind == "split":
    s = V // 2
    half = n // 2
    xs = rng.sample(range(0, s), half) + rng.sample(range(s + 1, V + 1), n - half)
    ps = [rng.choice([1, 1, 2, 3]) for _ in range(n)]
elif kind == "ends":
    s = V // 2
    half = n // 2
    xs = list(range(0, half)) + list(range(V - (n - half) + 1, V + 1))
    ps = [rng.randint(0, 2) for _ in range(n)]
elif kind == "dense":
    s = n // 2
    xs = list(range(n))
    ps = [rng.randint(0, 5) for _ in range(n)]
else:
    s = rng.randint(0, V)
    xs = rng.sample(range(V + 1), n)
    ps = [rng.randint(0, 100) for _ in range(n)]
order = list(range(n))
rng.shuffle(order)
print(n, s)
for i in order:
    print(xs[i], ps[i])
