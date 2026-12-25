import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
def build(n, shape):
    L, R = [0] * (n + 1), [0] * (n + 1)
    free = [(1, 0), (1, 1)]
    for v in range(2, n + 1):
        if shape in ("left", "right", "zigzag"):
            p, s = v - 1, {"left": 0, "right": 1, "zigzag": v % 2}[shape]
        elif shape == "complete":
            p, s = v // 2, v % 2
        elif shape == "comb":
            p, s = (v - 1, 1) if v % 2 == 0 else (v - 2, 0)
        else:
            low = max(0, len(free) - 3) if shape == "deep" else 0
            i = rng.randrange(low, len(free))
            free[i], free[-1] = free[-1], free[i]
            p, s = free.pop()
            free += [(v, 0), (v, 1)]
        (L if s == 0 else R)[p] = v
    return L, R
n = 1 if kind == "one" else rng.randint(1, size) if kind in ("random", "deep", "zero", "tiny", "none") else size
shape = {"left": "left", "right": "right", "zigzag": "zigzag", "complete": "complete", "comb": "comb", "deep": "deep", "zeros": "left"}.get(kind, "random")
L, R = build(n, shape)
if kind == "zero":
    vals, k = [rng.choice([0, 0, 1, -1]) for _ in range(n)], 0
elif kind == "tiny":
    vals, k = [rng.randint(-2, 2) for _ in range(n)], rng.randint(-3, 3)
elif kind == "none":
    vals, k = [rng.randint(1, 9) for _ in range(n)], rng.choice([-5, 10**9, -10**9])
elif kind == "zeros":
    vals, k = [0] * n, 0
elif size >= 1000:
    vals, k = [rng.randint(-1000, 1000) for _ in range(n)], rng.randint(-500, 500)
else:
    vals, k = [rng.randint(-9, 9) for _ in range(n)], rng.randint(-9, 9)
print(n, k)
for i in range(1, n + 1):
    print(vals[i - 1], L[i], R[i])
