import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
if kind == "multiples":
    g = rng.choice([2, 3, 4, 6])
    a = [g * rng.randint(1, 4) if rng.random() < 0.85 else rng.randint(1, 9) for _ in range(n)]
elif kind == "tiny":
    a = [rng.randint(1, 6) for _ in range(n)]
elif kind == "equal":
    a = [rng.randint(1, n)] * n
elif kind == "two":
    pair = [rng.randint(2, 8), rng.randint(2, 8)]
    a = [rng.choice(pair) for _ in range(n)]
elif kind == "blocks":
    a = []
    while len(a) < n:
        g = rng.randint(1, 8)
        a += [g * rng.randint(1, 5) for _ in range(rng.randint(1, 6))]
    a = a[:n]
elif kind == "random":
    a = [rng.randint(1, 10**9) for _ in range(n)]
elif kind == "allgood":
    base = rng.randint(10**9 // 2, 10**9)
    a = [base] * n
elif kind == "bigblocks":
    a = []
    while len(a) < n:
        g = rng.randint(100, 20000)
        a += [g * rng.randint(1, 40000) for _ in range(rng.randint(50, 30000))]
    a = a[:n]
elif kind == "edgelen":
    g = n // 2
    a = [g * rng.randint(1, 3) for _ in range(n)]
elif kind == "breaks":
    a = [720720 * rng.randint(1, 1000) for _ in range(n)]
    for i in range(rng.randint(500, 1500), n, 2000):
        a[i] = rng.randint(1, 5)
else:
    a = [2 ** rng.randint(10, 29) for _ in range(n)]
print(n)
print(*a)
