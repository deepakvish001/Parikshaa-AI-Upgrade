import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if n <= 12:
    n = rng.randint(max(2, n - 4), n)
lamp = [rng.randint(0, 1) for _ in range(n)]
go = [[rng.randint(1, n) for _ in range(m)] for _ in range(n)]
if kind == "chain":
    lamp = [0] * (n - 1) + [1]
    for s in range(n):
        go[s] = [min(n, s + 2)] + [rng.choice([1, s + 1]) for _ in range(m - 1)]
        if m > 1 and rng.random() < 0.3:
            go[s][1] = min(n, s + 2)
elif kind == "ring":
    lamp = [0] * n
    lamp[rng.randrange(n)] = 1
    for s in range(n):
        go[s] = [(s + 1) % n + 1] + [s + 1] * (m - 1)
elif kind == "twins":
    h = (n + 1) // 2
    for s in range(h, n):
        lamp[s] = lamp[s - h]
        go[s] = [rng.choice([x, x + h if x + h <= n and x <= h else x]) for x in go[s - h]]
elif kind == "dark":
    lamp = [rng.randint(0, 1)] * n
elif kind == "rare":
    lamp = [0] * n
    lamp[rng.randrange(n)] = 1
elif kind == "slow":
    lamp = [0] * (n - 1) + [1]
    for s in range(n):
        go[s] = [rng.randint(1, s + 1) for _ in range(m)]
        go[s][s * m // n] = min(n, s + 2)
elif kind == "stay":
    for s in range(n):
        go[s] = [s + 1 if rng.random() < 0.6 else x for x in go[s]]
elif kind == "period":
    p = max(2, n // 3)
    lamp = [1 if s % p == 0 else 0 for s in range(n)]
    n2 = n
    for s in range(n2):
        go[s] = [(s + 1) % (n2 - n2 % p) + 1] + [s + 1] * (m - 1)
if kind in ("chain", "slow", "ring", "twins", "stay") and rng.random() < 0.7:
    q = list(range(n))
    rng.shuffle(q)
    lamp2, go2 = [0] * n, [None] * n
    for s in range(n):
        lamp2[q[s]] = lamp[s]
        go2[q[s]] = [q[x - 1] + 1 for x in go[s]]
    lamp, go = lamp2, go2
print(n, m)
print(*lamp)
for row in go:
    print(*row)
