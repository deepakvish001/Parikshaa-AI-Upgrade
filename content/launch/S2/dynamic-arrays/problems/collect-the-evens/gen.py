# Args: seed n lo hi [mode]. Prints one test: n, then n values in lo..hi.
# Modes: random (default), odd (every value odd), even (every value even),
#        negative (every value below 0, odd and even mixed).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def pick(parity=None):
    while True:
        x = rng.randint(lo, hi)
        if mode == "negative" and x >= 0:
            continue
        if parity is None or x % 2 == parity:
            return x


if mode == "odd":
    a = [pick(1) for _ in range(n)]
elif mode == "even":
    a = [pick(0) for _ in range(n)]
else:
    a = [pick() for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
