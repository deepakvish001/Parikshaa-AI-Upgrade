import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, L = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, A[4])
elif kind == "high":
    a = arr(n, A[4], A[5])
elif kind == "multiples":
    # every period is a multiple of A[4]
    a = [A[4] * rng.randint(1, A[5] // A[4]) for _ in range(n)]
elif kind == "divisors":
    whole = A[4]
    parts = [d for d in range(1, whole + 1) if whole % d == 0]
    a = [rng.choice(parts) for _ in range(n)]
elif kind == "all":
    # every period from A[4] down, again and again
    a = [A[4] - i % A[4] for i in range(n)]
    rng.shuffle(a)
elif kind == "two":
    a = [rng.choice([A[4], A[5]]) for _ in range(n)]
else:
    a = [A[4]] * n
print(n, L)
print(*a)
