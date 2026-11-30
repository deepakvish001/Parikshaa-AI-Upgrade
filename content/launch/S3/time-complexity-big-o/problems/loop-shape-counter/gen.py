# Args: seed t mode. Prints one test.
# Modes: small (n in 1..300, brute-friendly), random (n in 1..10^9), big (n in 9*10^8..10^9),
# border (n near the 32-bit borders 46341 and 65536, shapes B and D), anti (shapes A and B with n = 10^9),
# all (every shape with n = 10^9 - q, t ignored: 4 lines per shape, 16 lines).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
shapes = "ABCD"
lines = []
if mode == "all":
    for c in shapes:
        for q in range(4):
            lines.append(f"{c} {10**9 - q}")
else:
    for _ in range(t):
        if mode == "small":
            c, n = rng.choice(shapes), rng.randint(1, 300)
        elif mode == "big":
            c, n = rng.choice(shapes), rng.randint(9 * 10**8, 10**9)
        elif mode == "border":
            c, n = rng.choice("BD"), rng.choice([46340, 46341, 46342, 65535, 65536, 65537]) + rng.randint(0, 3)
        elif mode == "anti":
            c, n = rng.choice("AB"), 10**9
        else:
            c, n = rng.choice(shapes), rng.randint(1, 10**9)
        lines.append(f"{c} {n}")
print(len(lines))
print("\n".join(lines))
