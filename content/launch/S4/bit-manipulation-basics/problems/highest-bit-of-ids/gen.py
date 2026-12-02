# Args: seed q bits mode. Prints one test: q, then q IDs x with 0 <= x < 2^bits (bits <= 63).
# Modes:
#   random - x uniform in 0 .. 2^bits - 1 (almost always a full-width x)
#   width  - the bit width w is uniform in 0 .. bits, then x is uniform among the w-bit values
#   pow    - x = 2^i, i uniform in 0 .. bits - 1
#   powm1  - x = 2^i - 1, i uniform in 1 .. bits (all 1s: where floating-point log2 rounds up)
#   near   - x = 2^i + d with d in -2 .. 2, kept inside 0 .. 2^bits - 1
#   zero   - mostly 0, some 1 and 2
import random
import sys

args = sys.stdin.readline().split()
seed, q, bits = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
top = (1 << bits) - 1


def one():
    if mode == "width":
        w = rng.randint(0, bits)
        return 0 if w == 0 else rng.randint(1 << (w - 1), (1 << w) - 1)
    if mode == "pow":
        return 1 << rng.randint(0, bits - 1)
    if mode == "powm1":
        return (1 << rng.randint(1, bits)) - 1
    if mode == "near":
        x = (1 << rng.randint(0, bits - 1)) + rng.randint(-2, 2)
        return min(max(x, 0), top)
    if mode == "zero":
        return rng.choice([0, 0, 0, 1, 2])
    return rng.randint(0, top)


print(q)
print("\n".join(str(one()) for _ in range(q)))
