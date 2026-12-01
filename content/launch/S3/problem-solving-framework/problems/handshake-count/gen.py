# Args: seed t mode. Prints one test.
# Modes: small (n in 1..1000), random (n in 1..2*10^9), max (n near 2*10^9), border (n around the 32-bit borders).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 2 * 10**9
ns = []
for _ in range(t):
    if mode == "small":
        ns.append(rng.randint(1, 1000))
    elif mode == "max":
        ns.append(rng.randint(TOP - 1000, TOP))
    elif mode == "border":
        ns.append(rng.choice([46341, 46342, 65536, 65537, 92682, 92683]) + rng.randint(-3, 3))
    else:
        ns.append(rng.randint(1, TOP))
print(len(ns))
print("\n".join(map(str, ns)))
