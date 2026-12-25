import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, k, m = A[1], A[2], A[3], A[4]
if kind == "few":
    code = arr(n, 1, 3)
elif kind == "some":
    code = arr(n, 1, 6)
elif kind == "same":
    code = [5] * n
elif kind == "blocks":
    code = [1 + (i // max(1, m)) % 4 for i in range(n)]
elif kind == "cycle":
    code = [1 + i % max(1, k) for i in range(n)]
elif kind == "distinct":
    code = list(range(1, n + 1))
elif kind == "tail":
    code = [1] * (n - m) + [2] * m
elif kind == "heavy":
    code = [1 if rng.random() < 0.9 else rng.randint(2, 4) for _ in range(n)]
else:
    code = arr(n, 1, A[5] if len(A) > 5 else 100000)
print(n, k, m)
print(*code)
