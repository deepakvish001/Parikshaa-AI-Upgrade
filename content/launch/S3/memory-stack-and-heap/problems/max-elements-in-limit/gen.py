# Args: seed t mode. Prints one test.
# Modes:
#   small  - M in 1..64
#   random - M anywhere in 1..4096
#   high   - M in 2048..4096 (M * 2^20 does not fit in a 32-bit int)
#   powers - M is a power of two from 1 to 4096
import random
import sys

TYPES = ["char", "int", "long", "double"]
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def pick_m():
    if mode == "small":
        return rng.randint(1, 64)
    if mode == "high":
        return rng.randint(2048, 4096)
    if mode == "powers":
        return 2 ** rng.randint(0, 12)
    return rng.randint(1, 4096)


lines = [str(t)]
for _ in range(t):
    lines.append(f"{pick_m()} {rng.choice(TYPES)}")
print("\n".join(lines))
