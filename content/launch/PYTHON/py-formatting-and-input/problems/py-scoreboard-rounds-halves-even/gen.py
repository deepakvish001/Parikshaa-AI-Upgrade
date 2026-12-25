import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "halves":
    xs = [2 * rng.randint(-3, 3) + 1 if i % 2 == 0 else 0 for i in range(n)]
    xs = [x if i % 4 == 0 else rng.randint(-2, 2) for i, x in enumerate(xs)]
elif kind == "neg":
    xs = [-rng.randint(0, 15) for _ in range(n)]
elif kind == "fives":
    xs = [rng.choice([-15, -5, 5, 15, 25]) for _ in range(n)]
elif kind == "big":
    xs = [rng.randint(900, 1000) for _ in range(n)]
elif kind == "low":
    xs = [-rng.randint(900, 1000) for _ in range(n)]
elif kind == "small":
    xs = [rng.randint(-6, 6) for _ in range(n)]
else:
    xs = [rng.randint(-1000, 1000) for _ in range(n)]
print(n)
print(*xs)
