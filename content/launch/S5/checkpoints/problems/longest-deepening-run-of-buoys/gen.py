import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
order = list(range(1, n + 1))
rng.shuffle(order)
if mode == "rise":
    values = sorted(rng.sample(range(1, 10**6 + 1), n))
elif mode == "fall":
    values = sorted(rng.sample(range(1, 10**6 + 1), n), reverse=True)
elif mode == "few":
    values = [rng.randint(1, 3) for _ in range(n)]
else:
    values = [rng.randint(1, 10**6) for _ in range(n)]
depth = [0] * (n + 1)
nxt = [0] * (n + 1)
for i, b in enumerate(order):
    depth[b] = values[i]
    if i + 1 < n:
        nxt[b] = order[i + 1]
print(n, order[0])
print(*depth[1:])
print(*nxt[1:])
