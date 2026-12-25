import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "big":
    B = 10**9
    R = rng.randint(0, 10)
    d = [rng.randint(9 * 10**8, 10**9) for _ in range(n)]
elif kind == "tiny":
    B = 10**9
    R = rng.randint(0, 100)
    d = [rng.randint(1, 1000) for _ in range(n)]
elif kind == "exact":
    B = 20
    R = 5
    d = [rng.choice([5, 10, 15, 16, 3]) for _ in range(n)]
elif kind == "declined":
    B = 50
    R = 40
    d = [rng.randint(11, 60) for _ in range(n)]
else:
    B = rng.randint(2, 30)
    R = rng.choice([0, rng.randint(0, B - 1), B - 1])
    d = [rng.randint(1, B + 3) for _ in range(n)]
print(n, B, R)
print(*d)
