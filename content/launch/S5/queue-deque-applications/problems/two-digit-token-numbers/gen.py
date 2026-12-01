# Args: seed t kmax [mode]. Prints one test: two different digits 1..9 (in random order) and t values of k.
# Modes: random (default), big (k close to kmax), edge (k at the ends of a length: 2^L - 2 and 2^L - 1),
#        swap (the bigger digit is given first), low (digits 1 and 2).
import random
import sys

args = sys.stdin.readline().split()
seed, t, kmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
d1, d2 = rng.sample(range(1, 10), 2)
if mode == "swap" and d1 < d2:
    d1, d2 = d2, d1
if mode == "low":
    d1, d2 = rng.choice([(1, 2), (2, 1)])
ks = []
for _ in range(t):
    if mode == "big":
        k = rng.randint(max(1, kmax - 1000), kmax)
    elif mode == "edge":
        L = rng.randint(1, 16)
        k = min(kmax, max(1, rng.choice([2 ** L - 2, 2 ** L - 1, 2 ** L])))
    else:
        k = rng.randint(1, kmax)
    ks.append(k)
print(d1, d2, t)
print("\n".join(map(str, ks)))
