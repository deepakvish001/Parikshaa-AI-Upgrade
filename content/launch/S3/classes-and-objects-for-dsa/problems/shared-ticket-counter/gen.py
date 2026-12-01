# Args: seed k q mode. Prints one test.
# Modes: random (about 1/2 inc, 1/4 get, 1/4 total), totalheavy (about 2/3 inc, 1/3 total: kills summing on every
# total), getheavy (about 1/2 inc, 1/2 get), one (every inc and get uses counter 1), spread (inc counters in order 1..k).
# The last operation is always a total, so the output is never empty.
import random
import sys

args = sys.stdin.readline().split()
seed, k, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
ops = []
for j in range(q - 1):
    r = rng.random()
    i = 1 if mode == "one" else (j % k + 1 if mode == "spread" else rng.randint(1, k))
    if mode == "totalheavy":
        ops.append(f"inc {i}" if r < 0.67 else "total")
    elif mode == "getheavy":
        ops.append(f"inc {i}" if r < 0.5 else f"get {i}")
    else:
        if r < 0.5:
            ops.append(f"inc {i}")
        elif r < 0.75:
            ops.append(f"get {i}")
        else:
            ops.append("total")
ops.append("total")
print(k, q)
print("\n".join(ops))
