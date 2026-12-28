import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, g, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    a = k if kind == "full" else rng.randint(1, k)
    b = g if kind == "full" else rng.randint(1, g)
    out.append("%d %d" % (a, b))
    seen = 0
    for _ in range(b):
        size = m if kind == "full" else rng.randint(0, m)
        if kind == "single":
            size = rng.choice([0, 1, 1, 1])
        rolls, luck = [], []
        for _ in range(size):
            seen += 1
            rolls.append(str(rng.randint(1, 100000)))
            x = rng.randrange(4096)
            if kind == "border" and rng.random() < 0.7:
                j = min(seen - 1, max(0, a - rng.randint(0, 1)))
                x = min(4095, -(-j * 4096 // seen))
            if kind == "low":
                x = rng.randrange(1500)
            luck.append(str(x / 4096))
        out.append(str(size))
        if size:
            out += [" ".join(rolls), " ".join(luck)]
print("\n".join(out))
