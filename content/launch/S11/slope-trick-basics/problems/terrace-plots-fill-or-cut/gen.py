import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
V = A[3]
W = A[4]
up = [rng.randint(1, W) for _ in range(n)]
down = [rng.randint(1, W) for _ in range(n)]
if kind == "random":
    a = arr(n, 0, V)
elif kind == "equal":
    a = [rng.randint(0, V)] * n
elif kind == "falling":
    a = sorted(arr(n, 0, V), reverse=True)
elif kind == "rising":
    a = sorted(arr(n, 0, V))
elif kind == "zigzag":
    a = [V if i % 2 else 0 for i in range(n)]
elif kind == "two":
    a = [rng.choice([0, V]) for _ in range(n)]
elif kind == "pile":
    a = [i * V // max(1, n - 1) for i in range(n)]
    up = [W] * n
    down = [1] * n
elif kind == "cheapup":
    a = sorted(arr(n, 0, V))
    up = [W] * n
    down = [rng.randint(1, 3) for _ in range(n)]
elif kind == "lastheavy":
    a = [0] * (n - 1) + [V]
    up = [W] * n
    down = [W] * n
else:
    a = [(V - i * 3) % (V + 1) for i in range(n)]
print(n)
print(*a)
print(*up)
print(*down)
