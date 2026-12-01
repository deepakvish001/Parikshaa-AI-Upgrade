# Args: seed t mode. Prints one test.
# Modes: random (k anywhere in 0..62), high (k in 31..62, breaks 32-bit), low (k in 0..30), all (k = 0..62 in order, t ignored).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
if mode == "all":
    ks = list(range(63))
elif mode == "high":
    ks = [rng.randint(31, 62) for _ in range(t)]
elif mode == "low":
    ks = [rng.randint(0, 30) for _ in range(t)]
else:
    ks = [rng.randint(0, 62) for _ in range(t)]
print(len(ks))
print("\n".join(map(str, ks)))
