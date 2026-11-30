# Args: seed n lo hi t [mode]. Prints one test with target t.
# Modes: random (default), same (every value equal), ties (values t + d and t - d, the bigger one first,
#        plus values farther away), far (values near hi, so gaps to a target near lo are huge),
#        exact (t itself appears somewhere).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, t = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "ties":
    d = rng.randint(1, 1000)
    a = []
    for i in range(n):
        r = rng.random()
        if r < 0.2:
            a.append(t + d)
        elif r < 0.4:
            a.append(t - d)
        else:
            far = rng.randint(d + 1, d + 100000)
            a.append(t + far if rng.random() < 0.5 else t - far)
    a[0] = t + d
    a = [min(hi, max(lo, x)) for x in a]
elif mode == "far":
    a = [hi - rng.randint(0, 1000000) for _ in range(n)]
    a[rng.randint(0, n - 1)] = hi
elif mode == "exact":
    a = [rng.randint(lo, hi) for _ in range(n)]
    a[rng.randint(0, n - 1)] = t
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n, t)
print(" ".join(map(str, a)))
