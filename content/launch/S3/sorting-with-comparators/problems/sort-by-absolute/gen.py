# Args: seed n mode. Prints one test. Values are 32-bit signed integers.
# Modes:
#   small   - values -5..5: many equal sizes, both signs (the brute checks these)
#   random  - values anywhere in -2^31..2^31-1
#   pairs   - values come as x and -x, shuffled, positive often first (breaks a wrong tie rule)
#   extreme - values near -2^31 and 2^31-1, always with -2^31 itself (breaks int abs in Java)
#   zeros   - mostly 0, some 1 and -1
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LO, HI = -(2**31), 2**31 - 1

vals = []
if mode == "pairs":
    while len(vals) < n:
        x = rng.randint(1, HI)
        vals.append(x)
        if len(vals) < n:
            vals.append(-x)
    # keep many pairs with the positive one first in the input
    for i in range(0, n - 1, 2):
        if rng.random() < 0.3:
            vals[i], vals[i + 1] = vals[i + 1], vals[i]
    blocks = [vals[i:i + 2] for i in range(0, n, 2)]
    rng.shuffle(blocks)
    vals = [v for b in blocks for v in b]
else:
    for i in range(n):
        if mode == "small":
            v = rng.randint(-5, 5)
        elif mode == "extreme":
            v = rng.choice([LO, LO + 1, LO + 2, HI, HI - 1, -HI, 0, 1, -1]) if i else LO
        elif mode == "zeros":
            v = rng.choice([0, 0, 0, 0, 1, -1])
        else:
            v = rng.randint(LO, HI)
        vals.append(v)
    if mode == "extreme":
        rng.shuffle(vals)
print(n)
print(" ".join(map(str, vals)))
