# Args: seed n lo hi [mode]. Prints one test of n prices in lo..hi.
# Modes: random (default), same (every price equal), minfirst (the lowest price is the first one),
#        dupmin (the lowest price appears many times), desc (prices never go up).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
a = [rng.randint(lo, hi) for _ in range(n)]
if mode == "same":
    a = [a[0]] * n
elif mode == "minfirst":
    m = min(a)
    k = a.index(m)
    a[0], a[k] = a[k], a[0]
elif mode == "dupmin":
    m = min(a)
    for j in range(n):
        if rng.random() < 0.4:
            a[j] = m
elif mode == "desc":
    a.sort(reverse=True)
print(n)
print(" ".join(map(str, a)))
