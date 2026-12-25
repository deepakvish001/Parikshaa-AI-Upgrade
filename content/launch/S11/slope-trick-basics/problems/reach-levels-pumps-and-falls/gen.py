import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
V, C = A[3], A[4]
if kind == "random":
    a = arr(n, 0, V)
elif kind == "equal":
    a = [rng.randint(0, V)] * n
elif kind == "rising":
    a = sorted(arr(n, 0, V))
elif kind == "falling":
    a = sorted(arr(n, 0, V), reverse=True)
elif kind == "zigzag":
    a = [V if i % 2 else 0 for i in range(n)]
elif kind == "two":
    a = [rng.choice([0, V]) for _ in range(n)]
elif kind == "cliff":
    a = [0] * (n // 2) + [V] * (n - n // 2)
else:
    a = arr(n, 0, V)
print(n)
print(*a)
if n > 1:
    for side in range(2):
        if kind == "cliff" or kind == "big":
            row = [C] * (n - 1)
        elif kind == "zigzag":
            row = [C if rng.random() < 0.9 else rng.randint(0, 3) for _ in range(n - 1)]
        elif kind == "oneway":
            row = [C if side == 0 else 0] * (n - 1)
        elif kind == "free":
            row = [rng.choice([0, 0, C]) for _ in range(n - 1)]
        else:
            row = arr(n - 1, 0, C)
        print(*row)
