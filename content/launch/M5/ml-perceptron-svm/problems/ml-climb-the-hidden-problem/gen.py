import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, K, kind = A
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    c = d if full else rng.randint(1, d)
    k = K if full else rng.randint(1, K)
    leak = round(rng.choice([0.05, 0.3, 1, 4, 10]) * rng.uniform(0.6, 1), 2)
    sound = round(leak * rng.uniform(0.2, 1), 2)
    if kind == "soft":
        leak, sound = 0.02, 0.01
    if kind == "hard":
        leak, sound = 10, 9.5
    leak, sound = max(leak, 0.01), max(sound, 0.01)
    out.append("%d %d %d %s %s" % (m, c, k, leak, sound))
    hidden = [rng.gauss(0, 1) for _ in range(c)]
    wide = 1 if full else rng.choice([0.5, 1, 2])
    old = []
    for i in range(m):
        x = [round(rng.gauss(0, wide), 2) for _ in range(c)]
        if kind == "whole":
            x = [rng.randint(-2, 2) for _ in range(c)]
        if kind == "zeros" and rng.random() < 0.3:
            x = [0] * c
        if kind == "copies" and old and rng.random() < 0.5:
            x = rng.choice(old)
        old.append(x)
        x = [min(10, max(-10, v)) for v in x]
        y = 1 if sum(p * v for p, v in zip(hidden, x)) > 0 else -1
        if rng.random() < 0.15:
            y = -y
        if kind == "leaks":
            y = 1
        out.append(" ".join(map(str, x + [y])))
print("\n".join(out))
