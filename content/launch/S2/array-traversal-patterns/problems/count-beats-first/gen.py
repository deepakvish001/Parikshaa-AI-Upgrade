# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every score equal), firstbig (the first score is the biggest, others below it),
#        firstsmall (the first score is lo, others above it), ties (about half the later scores equal the first),
#        dips (the first score is hi and the rest go up and down below it, so there are rises but no winners).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "firstbig":
    a = [rng.randint(lo, hi - 1) for _ in range(n)]
    a[0] = hi
elif mode == "firstsmall":
    a = [rng.randint(lo + 1, hi) for _ in range(n)]
    a[0] = lo
elif mode == "ties":
    a = [rng.randint(lo, hi) for _ in range(n)]
    for i in range(1, n):
        if rng.random() < 0.5:
            a[i] = a[0]
elif mode == "dips":
    a = [rng.randint(lo, hi - 1) if i % 2 == 0 else rng.randint(lo, (lo + hi) // 2) for i in range(n)]
    a[0] = hi
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
