# Args: seed q mode. Prints one test: q, then q lines "w u".
# Size note: q is at most 3 * 10^4, so the largest input (32-bit lines of 14 bytes) is about
# 420 KB and the largest output (lines like "-2147483648 2147483647" of 23 bytes) about 690 KB.
# Modes:
#   random - w from {8, 16, 32}, u uniform in 0..2^w - 1
#   w8, w16, w32 - one width only, u uniform
#   neg    - the sign bit is set: u in 2^(w - 1)..2^w - 1
#   pos    - the sign bit is clear: u in 0..2^(w - 1) - 1
#   edges  - u is one of 0, 1, 2^(w - 1) - 1, 2^(w - 1), 2^(w - 1) + 1, 2^w - 2, 2^w - 1
#   half   - mostly u = 2^(w - 1), the most negative value (catches a strict > on the sign test)
#   small  - u in 0..300 with random widths: the same small pattern means different things
#   minval - every line is 32 2^31: the longest output line
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
lines = []
for _ in range(q):
    if mode in ("w8", "w16", "w32"):
        w = int(mode[1:])
    elif mode == "minval":
        w = 32
    else:
        w = rng.choice((8, 16, 32))
    half, size = 1 << (w - 1), 1 << w
    if mode == "neg":
        u = rng.randint(half, size - 1)
    elif mode == "pos":
        u = rng.randint(0, half - 1)
    elif mode == "edges":
        u = rng.choice((0, 1, half - 1, half, half + 1, size - 2, size - 1))
    elif mode == "half":
        u = half if rng.random() < 0.8 else rng.randint(0, size - 1)
    elif mode == "small":
        u = rng.randint(0, min(300, size - 1))
    elif mode == "minval":
        u = half
    else:
        u = rng.randint(0, size - 1)
    lines.append(f"{w} {u}")
print(q)
print("\n".join(lines))
