# Args: seed rlo rhi blo bhi [mode]. Prints "r bl" with r in rlo..rhi and bl in blo..bhi.
# Modes: range (default), whole (bl is a multiple of 6, so the overs end in .0), edges (r and bl at their ends).
# A rounding tie (r * 6 / bl ends in 5 at the third decimal, like 0.125) is never printed: r is moved down
# until it is not a tie (r = 0 is never a tie).
import random
import sys


def tie(r, bl):
    return (r * 6000) % bl == 0 and (r * 6000 // bl) % 10 == 5


args = sys.stdin.readline().split()
seed, rlo, rhi, blo, bhi = (int(x) for x in args[:5])
mode = args[5] if len(args) > 5 else "range"
rng = random.Random(seed)
if mode == "edges":
    r, bl = rng.choice([rlo, rhi]), rng.choice([blo, bhi])
elif mode == "whole":
    r, bl = rng.randint(rlo, rhi), 6 * rng.randint(max(1, (blo + 5) // 6), bhi // 6)
else:
    r, bl = rng.randint(rlo, rhi), rng.randint(blo, bhi)
while tie(r, bl):
    r -= 1
print(r, bl)
