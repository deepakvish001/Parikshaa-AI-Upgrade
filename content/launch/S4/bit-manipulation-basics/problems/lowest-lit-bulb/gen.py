# Args: seed q bits mode. Prints one test: q, then q states x (1 <= x < 2^bits, bits <= 63).
# Modes:
#   random - x uniform in 1 .. 2^bits - 1 (the lowest lit bulb is usually 0, 1 or 2)
#   lowbit - the index of the lowest lit bulb is uniform in 0 .. bits - 1, the bulbs above it are random
#   high   - like lowbit, but the lowest lit bulb is at index 31 or more (breaks int shifts and 32-bit ctz)
#   pow    - x is a single power of two 2^i, i uniform in 0 .. bits - 1
#   top    - every x has bit bits - 1 set and a random lowest bit, so x is as long as allowed
import random
import sys

args = sys.stdin.readline().split()
seed, q, bits = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def with_low(i):
    # Bit i is the lowest 1; the bits from i + 1 to bits - 1 are random.
    above = bits - 1 - i
    r = rng.getrandbits(above) if above > 0 else 0
    return ((r << 1) | 1) << i


xs = []
for _ in range(q):
    if mode == "lowbit":
        x = with_low(rng.randint(0, bits - 1))
    elif mode == "high":
        x = with_low(rng.randint(min(31, bits - 1), bits - 1))
    elif mode == "pow":
        x = 1 << rng.randint(0, bits - 1)
    elif mode == "top":
        i = rng.randint(0, bits - 1)
        x = with_low(i) | (1 << (bits - 1))
    else:
        x = rng.randint(1, (1 << bits) - 1)
    xs.append(x)
print(q)
print("\n".join(map(str, xs)))
