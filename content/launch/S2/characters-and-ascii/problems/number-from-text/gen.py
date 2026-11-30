# Args: seed t lmin lmax [mode]. Prints one test: t digit strings, each with a length in lmin..lmax.
# Modes: random (default), zeros (many leading zeros), allzero (only zeros), nines (only nines),
#        big (the value is at least 2^31, sometimes with leading zeros; needs lmax >= 10).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lmin, lmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    length = rng.randint(lmin, lmax)
    if mode == "allzero":
        s = "0" * length
    elif mode == "nines":
        s = "9" * length
    elif mode == "zeros":
        z = rng.randint(0, length - 1)
        s = "0" * z + "".join(rng.choice("0123456789") for _ in range(length - z))
    elif mode == "big":
        length = max(length, 10)
        digits = rng.randint(10, length)
        v = rng.randint(max(2**31, 10 ** (digits - 1)), 10**digits - 1)
        s = str(v)
        s = "0" * (length - len(s)) + s if rng.random() < 0.5 else s
    else:
        s = "".join(rng.choice("0123456789") for _ in range(length))
    lines.append(s)
print("\n".join(lines))
