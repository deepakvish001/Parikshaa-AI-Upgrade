import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, d = int(A[1]), A[2], int(A[3])
if kind == "small":
    a = [rng.randint(0, 8) for _ in range(n)]
    d = rng.randint(-3, 3)
elif kind == "steps":
    a = [20 + d * rng.randint(0, 5) for _ in range(n)]
    a = [max(0, x) for x in a]
elif kind == "same":
    a = [7] * n
elif kind == "two":
    a = [rng.choice([5, 5 + abs(d)]) for _ in range(n)]
elif kind == "line":
    start = 0 if d >= 0 else 10**9
    a = [start + d * i for i in range(n)]
elif kind == "reverse":
    start = 0 if d >= 0 else 10**9
    a = [start + d * i for i in range(n)][::-1]
elif kind == "mixed":
    a = [rng.randint(0, 2000) * max(1, abs(d)) % (10**9 + 1) for _ in range(n)]
else:
    a = [rng.choice([0, 10**9]) if rng.random() < 0.5 else rng.randint(0, 10**9) for _ in range(n)]
print(len(a), d)
print(*a)
