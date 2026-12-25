import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
if kind == "same":
    k, a = 2, [rng.randint(0, big)] * n
elif kind == "line":
    step = 10**9 // n
    k, a = 2, [i * step for i in range(n)]
elif kind == "zigzag":
    k, a = 2, [0 if i % 2 == 0 else big for i in range(n)]
elif kind == "wave":
    k, a = 2, [(5, 7, 5, 3)[i % 4] for i in range(n)]
elif kind == "tiny":
    k = rng.randint(2, min(n, 4))
    a = [rng.randint(0, 2) for _ in range(n)]
elif kind == "mirror":
    steps = [rng.randint(-3, 3) for _ in range(n // 2)]
    steps = (steps + steps[::-1] + [1])[: n - 1]
    a = [500000]
    for s in steps:
        a.append(a[-1] + s)
    k = rng.randint(2, 4)
elif kind == "long":
    k, a = rng.randint(n // 2, n), [i % 2 * 9 for i in range(n)]
elif kind == "whole":
    k, a = n, [7] * n
else:
    k, a = 2, [rng.randint(0, big) for _ in range(n)]
print(n, k)
print(*a)
