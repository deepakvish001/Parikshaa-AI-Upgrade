import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, top = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 0, top)
elif kind == "all":
    a = [i % (top + 1) for i in range(n)]
elif kind == "same":
    a = [top] * n
elif kind == "powers":
    a = [1 << rng.randrange(top.bit_length()) for _ in range(n)]
elif kind == "chain":
    a = [(1 << rng.randint(0, top.bit_length())) - 1 for _ in range(n)]
elif kind == "few":
    pool = [rng.randint(0, top) for _ in range(5)]
    a = [rng.choice(pool) for _ in range(n)]
elif kind == "near":
    base = rng.randint(0, top)
    a = [base ^ (1 << rng.randrange(top.bit_length())) if rng.random() < 0.8 else base for _ in range(n)]
else:
    a = [rng.randint(0, top) & rng.randint(0, top) for _ in range(n)]
rng.shuffle(a)
print(n)
print(*a)
