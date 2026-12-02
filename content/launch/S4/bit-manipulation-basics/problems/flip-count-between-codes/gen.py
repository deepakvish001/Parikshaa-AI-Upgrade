# Args: seed q bits mode. Prints one test: q, then q lines "a b" with 0 <= a, b < 2^bits (bits <= 63).
# Modes:
#   random - a and b uniform in 0 .. 2^bits - 1
#   close  - b is a with 1 to 3 random bits flipped
#   equal  - b = a on every line (the answer is "0 -1")
#   high   - b is a with random flips only in bits 32 .. bits - 1 (breaks a 32-bit popcount)
#   short  - a is below 2^8 and b is long, so b has 1s far above the top of a
#   mix    - each line picks one of the modes above
import random
import sys

args = sys.stdin.readline().split()
seed, q, bits = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
top = (1 << bits) - 1


def line(m):
    a = rng.randint(0, top)
    if m == "close":
        b = a
        for _ in range(rng.randint(1, 3)):
            b ^= 1 << rng.randint(0, bits - 1)
    elif m == "equal":
        b = a
    elif m == "high":
        lo = min(32, bits - 1)
        mask = rng.getrandbits(bits - lo) << lo
        if mask == 0:
            mask = 1 << (bits - 1)
        b = a ^ mask
    elif m == "short":
        a = rng.randint(0, 255)
        b = rng.randint(0, top) | (1 << (bits - 1))
    else:
        b = rng.randint(0, top)
    if rng.random() < 0.5:
        a, b = b, a
    if m == "short":
        a, b = min(a, b), max(a, b)
    return a, b


rows = []
for _ in range(q):
    m = rng.choice(["random", "close", "equal", "high", "short"]) if mode == "mix" else mode
    rows.append("%d %d" % line(m))
print(q)
print("\n".join(rows))
