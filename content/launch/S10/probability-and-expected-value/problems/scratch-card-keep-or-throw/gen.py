import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "equal":
    a = [rng.randint(1, 10**6)] * n
elif kind == "zero":
    a = [0] * n
elif kind == "jackpot":
    a = [0] * (n - 1) + [10**6]
    rng.shuffle(a)
elif kind == "two":
    a = [rng.choice([10, 1000]) for _ in range(n)]
elif kind == "few":
    a = [rng.randint(0, 5) for _ in range(n)]
elif kind == "close":
    a = [10**6 - i for i in range(n)]
    rng.shuffle(a)
elif kind == "spread":
    a = [int(10**6 * (i / n) ** 8) for i in range(n)]
    rng.shuffle(a)
else:
    a = [rng.randint(0, 10**6) for _ in range(n)]
print(n, k)
print(*a)
