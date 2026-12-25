import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]
hs = []
for i in range(n):
    if kind == "random":
        a, b = sorted((rng.randint(1, T), rng.randint(1, T)))
    elif kind == "short":
        a = rng.randint(1, T)
        b = min(T, a + rng.randint(0, 2))
    elif kind == "long":
        a = rng.randint(1, max(1, T // 5))
        b = rng.randint(max(a, T - T // 5), T)
    elif kind == "same":
        a, b = max(1, T // 3), max(1, 2 * T // 3)
    elif kind == "chain":
        step = max(1, T // n)
        a = min(T, i * step + 1)
        b = min(T, a + step - 1)
    elif kind == "touch":
        step = max(1, T // n)
        a = min(T, i * step + 1)
        b = min(T, a + step)
    elif kind == "nested":
        a = min(i + 1, (T + 1) // 2)
        b = T + 1 - a
    elif kind == "late":
        b = T - rng.randint(0, min(T - 1, 3 * n))
        a = max(1, b - rng.randint(0, 2))
    elif kind == "middle":
        a = b = T // 2 + 2 * i
    elif kind == "whole":
        a, b = 1, T
    elif kind == "starts":
        a = rng.choice([1, max(1, T // 2), T])
        b = rng.randint(a, T)
    else:
        a = b = rng.randint(1, T)
    hs.append((a, b))
rng.shuffle(hs)
print(n, T)
for a, b in hs:
    print(a, b)
