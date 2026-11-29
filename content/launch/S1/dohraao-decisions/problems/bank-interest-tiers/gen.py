# Args: seed [mode]. Prints one deposit p with 1 <= p <= 10^12.
# Modes: any (default: p spread over all sizes, from 1 digit to 13 digits),
#        near (p within 3 of 1 lakh or 10 lakh), big (p from 9 * 10^11 to 10^12).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
if mode == "near":
    p = rng.choice([100000, 1000000]) + rng.randint(-3, 3)
elif mode == "big":
    p = rng.randint(9 * 10**11, 10**12)
else:
    digits = rng.randint(1, 12)
    p = rng.randint(10 ** (digits - 1), 10**digits - 1)
print(p)
