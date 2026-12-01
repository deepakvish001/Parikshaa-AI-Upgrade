# Args: seed q mode. Prints one test: q, then q booking masks x, 1 per line.
# Size note: q is at most 5 * 10^4 and a mask has at most 10 digits, so the largest input and
# output are about 550 KB each.
# Modes:
#   random - x uniform in 0..2^32 - 1
#   top    - bit 31 set and bit 30 clear (the signed >> in Java turns bit 31 of the answer on)
#   high   - only bits 16..31 can be set (a 16-bit mask loses everything)
#   small  - x in 0..255
#   same   - every pair is 00 or 11, so the answer equals x
#   alt    - only odd bits or only even bits are set
#   low    - bit 0 often set, bit 31 often set (catches a shift that drops bit 0 or passes bit 31)
#   edges  - one of 0, 1, 2, 3, 2^31, 2^30, 2^32 - 1, 0xAAAAAAAA, 0x55555555
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
FULL = (1 << 32) - 1
vals = []
for _ in range(q):
    if mode == "top":
        x = (rng.getrandbits(30)) | (1 << 31)
    elif mode == "high":
        x = rng.getrandbits(16) << 16
    elif mode == "small":
        x = rng.randint(0, 255)
    elif mode == "same":
        x = 0
        for k in range(16):
            if rng.random() < 0.5:
                x |= 3 << (2 * k)
    elif mode == "alt":
        x = rng.getrandbits(32) & rng.choice((0xAAAAAAAA, 0x55555555))
    elif mode == "low":
        x = rng.getrandbits(32) | 1 | (1 << 31)
    elif mode == "edges":
        x = rng.choice((0, 1, 2, 3, 1 << 31, 1 << 30, FULL, 0xAAAAAAAA, 0x55555555))
    else:
        x = rng.getrandbits(32)
    vals.append(x)
print(q)
print("\n".join(map(str, vals)))
