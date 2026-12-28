import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, top, kind = A[0], A[1], A[2], A[3]
out = [str(n)]
for _ in range(n):
    v, r = rng.randint(1, top), rng.randint(0, 100)
    b = rng.randint(1, 12) if rng.random() < 0.7 else rng.randint(1, top)
    goal = rng.randint(0, min(10 ** 9, v + 2))
    if kind == "floor":
        v = 100 * rng.randint(1, max(1, top // 100))
        goal = min(10 ** 9, max(0, r * v // 100 + rng.choice([-1, 0, 0, 1, 2])))
    if kind == "whole":
        r = rng.randint(0, 99)
        k = rng.randint(1, 40)
        s = rng.randint(1, max(1, top // (100 * k)))
        v = 100 * k * s
        goal = r * k * s + (100 - r) * s
    if kind == "ends":
        r = rng.choice([0, 100])
        goal = rng.choice([0, v - 1, v, max(0, v // 3)])
    out.append("%d %d %d %d" % (v, r, b, goal))
print("\n".join(out))
