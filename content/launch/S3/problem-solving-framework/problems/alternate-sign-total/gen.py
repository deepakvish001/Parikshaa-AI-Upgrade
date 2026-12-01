# Args: seed t mode. Prints one test.
# Modes: small (n in 1..1000), random (n in 1..10^18), max (n near 10^18),
# border (n near 2^32 and 2^33, where the answer leaves a 32-bit int).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10**18
ns = []
for _ in range(t):
    if mode == "small":
        ns.append(rng.randint(1, 1000))
    elif mode == "max":
        ns.append(rng.randint(TOP - 1000, TOP))
    elif mode == "border":
        ns.append(rng.choice([2**31, 2**32, 2**33]) + rng.randint(-4, 4))
    else:
        ns.append(rng.randint(1, TOP))
print(len(ns))
print("\n".join(map(str, ns)))
