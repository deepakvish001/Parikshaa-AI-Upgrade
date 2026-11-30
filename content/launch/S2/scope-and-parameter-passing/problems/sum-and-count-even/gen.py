# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), even (every value even), odd (every value odd),
#        zero (about half the values are 0), negodd (mostly negative odd values).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def pick(parity):
    # A value in lo..hi with the given parity (0 even, 1 odd), or any value if none fits.
    x = rng.randint(lo, hi)
    if x % 2 != parity:
        if x + 1 <= hi:
            x += 1
        elif x - 1 >= lo:
            x -= 1
    return x


vals = []
for _ in range(n):
    if mode == "even":
        vals.append(pick(0))
    elif mode == "odd":
        vals.append(pick(1))
    elif mode == "zero":
        vals.append(0 if rng.random() < 0.5 else rng.randint(lo, hi))
    elif mode == "negodd":
        if rng.random() < 0.7 and lo < 0:
            x = rng.randint(lo, min(hi, -1))
            if x % 2 == 0:
                x = x + 1 if x + 1 <= min(hi, -1) else x - 1
            vals.append(x)
        else:
            vals.append(rng.randint(lo, hi))
    else:
        vals.append(rng.randint(lo, hi))
print(n)
print(" ".join(map(str, vals)))
