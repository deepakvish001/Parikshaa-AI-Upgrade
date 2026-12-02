# Args: seed q bits mode. Prints one test: q, then q lines "x l r" with 0 <= x < 2^bits and
# 0 <= l <= r <= bits - 1 (bits <= 63, so r <= 62).
# Modes:
#   random - l and r uniform (sorted), x uniform
#   wide   - the block has at least 32 bits (an int mask cannot hold it)
#   single - l = r, 1 bit flips
#   full   - l = 0 and r = bits - 1, every bit flips
#   high   - l >= 31, the block lies above the int range
#   edges  - the block touches bit 0 or bit bits - 1
import random
import sys

args = sys.stdin.readline().split()
seed, q, bits = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
top = bits - 1


def one():
    x = rng.getrandbits(bits)
    if mode == "wide":
        ln = rng.randint(min(32, bits), bits)
        l = rng.randint(0, bits - ln)
        r = l + ln - 1
    elif mode == "single":
        l = r = rng.randint(0, top)
    elif mode == "full":
        l, r = 0, top
    elif mode == "high":
        l = rng.randint(min(31, top), top)
        r = rng.randint(l, top)
    elif mode == "edges":
        if rng.random() < 0.5:
            l, r = 0, rng.randint(0, top)
        else:
            l, r = rng.randint(0, top), top
    else:
        l, r = sorted((rng.randint(0, top), rng.randint(0, top)))
    return f"{x} {l} {r}"


print(q)
print("\n".join(one() for _ in range(q)))
