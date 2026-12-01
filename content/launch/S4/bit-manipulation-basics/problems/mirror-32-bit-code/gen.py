# Args: seed q mode. Prints one test: q, then q codes x, 1 per line.
# Size note: q is at most 5 * 10^4 and a code has at most 10 digits, so the largest input and
# output are about 550 KB each.
# Modes:
#   random - x uniform in 0..2^32 - 1
#   small  - x in 1..65535 (the code has many leading zeros, which must be counted)
#   odd    - bit 0 is set, so the answer has bit 31 (a signed print turns it negative)
#   top    - bit 31 is set, so the answer has bit 0 (a 31-step loop never reads it)
#   single - exactly 1 bit set, at a random place
#   palin  - the 32 bits read the same both ways, so the answer equals x
#   edges  - one of 0, 1, 2, 2^31, 2^32 - 1, 0xFFFF, 0xFFFF0000, 0xAAAAAAAA, 0x55555555
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
FULL = (1 << 32) - 1


def rev(v):
    return int(format(v, "032b")[::-1], 2)


vals = []
for _ in range(q):
    if mode == "small":
        x = rng.randint(1, 65535)
    elif mode == "odd":
        x = rng.getrandbits(32) | 1
    elif mode == "top":
        x = rng.getrandbits(32) | (1 << 31)
    elif mode == "single":
        x = 1 << rng.randint(0, 31)
    elif mode == "palin":
        h = rng.getrandbits(16)
        x = (rev(h) & 0xFFFF0000) | h
    elif mode == "edges":
        x = rng.choice((0, 1, 2, 1 << 31, FULL, 0xFFFF, 0xFFFF0000, 0xAAAAAAAA, 0x55555555))
    else:
        x = rng.getrandbits(32)
    vals.append(x)
print(q)
print("\n".join(map(str, vals)))
