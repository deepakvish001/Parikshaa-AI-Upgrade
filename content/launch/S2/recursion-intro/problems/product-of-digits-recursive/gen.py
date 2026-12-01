# Args: seed t lo hi [mode]. Prints one test: t, then t numbers in lo..hi, one per line.
# Modes: random (default), nozero (every digit 1..9, random length), big (every digit 2..9,
#        the first digit never 1, many digits), lengths (random length, any digits).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def from_digits(first, rest, dmin):
    while True:
        d = rng.randint(dmin, 18)
        s = str(rng.choice(first)) + "".join(str(rng.choice(rest)) for _ in range(d - 1))
        v = int(s)
        if lo <= v <= hi:
            return v


lines = [str(t)]
for _ in range(t):
    if mode == "nozero":
        v = from_digits(range(1, 10), range(1, 10), 1)
    elif mode == "big":
        v = from_digits(range(2, 10), range(2, 10), 10)
    elif mode == "lengths":
        v = from_digits(range(1, 10), range(0, 10), 1)
    else:
        v = rng.randint(lo, hi)
    lines.append(str(v))
print("\n".join(lines))
