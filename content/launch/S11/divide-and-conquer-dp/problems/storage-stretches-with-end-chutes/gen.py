import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
B = 10**6
if kind == "small":
    w = arr(n, 0, 9)
elif kind == "spiky":
    w = [rng.choice([0, 0, 0, 1, 20, 50]) for _ in range(n)]
elif kind == "two":
    w = [rng.choice([1, B]) for _ in range(n)]
elif kind == "same":
    w = [B] * n
elif kind == "zero":
    w = [0] * n
elif kind == "ramp":
    w = [i * B // n for i in range(n)]
elif kind == "fall":
    w = [(n - i) * B // n for i in range(n)]
elif kind == "lumps":
    w = [B if rng.random() < 3 * k / n else rng.randint(0, 3) for _ in range(n)]
elif kind == "valley":
    w = [abs(2 * i - n) * B // n for i in range(n)]
elif kind == "pairs":
    w = [B if i % max(2, n // (k + 1)) < 2 else 1 for i in range(n)]
else:
    w = arr(n, 0, B)
print(n, k)
print(*w)
