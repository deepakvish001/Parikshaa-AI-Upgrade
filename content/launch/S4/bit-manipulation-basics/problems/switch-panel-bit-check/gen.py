# Args: seed q mode. Prints one test: "x q", then the q switch numbers on 1 line.
# Size: q = 10^5 switch numbers of at most 2 digits is about 300 KB of input and 400 KB of output.
# Modes:
#   random - x uniform in 0..2^63 - 1, switches uniform in 0..62
#   small  - x below 2^20, switches 0..62 (most high switches are OFF)
#   high   - only switches 31..62 can be ON, and only those are asked (breaks an int mask)
#   trap   - for i in 32..62, bit i is the opposite of bit i - 32; asks i in 32..62 (an int shift
#            that acts like i % 32 gets every answer wrong)
#   all    - x = 2^63 - 1, every switch ON
#   zero   - x = 0, every switch OFF
#   alt    - x = 0b0101...01 (every even switch ON), switches 0..62
#   top    - x has only bit 62 and bit 0, switches mostly 62, 0, 30, 31
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
lo, hi = 0, 62
if mode == "small":
    x = rng.randrange(1 << 20)
elif mode == "high":
    x = 0
    for b in range(31, 63):
        if rng.random() < 0.5:
            x |= 1 << b
    lo = 31
elif mode == "trap":
    low = rng.randrange(1 << 31)
    x = low
    for b in range(32, 63):
        if not (low >> (b - 32)) & 1:
            x |= 1 << b
    lo = 32
elif mode == "all":
    x = (1 << 63) - 1
elif mode == "zero":
    x = 0
elif mode == "alt":
    x = sum(1 << b for b in range(0, 63, 2))
elif mode == "top":
    x = (1 << 62) | 1
else:
    x = rng.randrange(1 << 63)
if mode == "top":
    idx = [rng.choice([62, 0, 30, 31, rng.randint(0, 62)]) for _ in range(q)]
else:
    idx = [rng.randint(lo, hi) for _ in range(q)]
print(x, q)
print(" ".join(map(str, idx)))
