import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2, n)
    now, times, levels = rng.randint(0, 100), [], []
    level = rng.randint(-500, 500)
    for i in range(m):
        times.append("%.1f" % (now / 10))
        if kind == "tiny":
            now += rng.randint(1, 5)
        elif kind == "whole":
            now += 10 * rng.randint(1, 9)
        else:
            now += rng.choice([1, 7, 20, 90, 400])
        if kind == "flat":
            level += rng.choice([0, 0, 3, -3])
        else:
            level = rng.randint(-1000, 1000)
        levels.append("%.2f" % (level if kind != "full" else level + rng.randint(-99, 0) / 100 if level > 0 else level))
    out += [str(m), " ".join(times), " ".join(levels)]
print("\n".join(out))
