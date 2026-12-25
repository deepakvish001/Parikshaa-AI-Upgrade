import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 6 if n <= 100 else 10**4
delta = [rng.randint(-V, V) for _ in range(n)]
floor = rng.randint(0, 100)
start = floor + rng.randint(0, 2 * V)
if kind == "atfloor":
    start = floor
elif kind == "nofloor":
    floor, start = 0, 10**9
elif kind == "down":
    delta = [rng.randint(-V, 1) for _ in range(n)]
    start = floor + rng.randint(0, 3)
elif kind == "up":
    delta = [rng.randint(0, V) for _ in range(n)]
elif kind == "zigzag":
    delta = [(V if i % 2 else -V) for i in range(n)]
    start = floor + rng.choice([0, V - 1, V])
elif kind == "zeros":
    delta = [rng.choice([-1, 0, 1]) for _ in range(n)]
    start = floor + rng.randint(0, 2)
elif kind == "full":
    delta = [rng.randint(1, V) for _ in range(n)]
print(n, start, floor)
print(*delta)
