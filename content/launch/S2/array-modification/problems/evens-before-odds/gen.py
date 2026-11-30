# Args: seed n lo hi [mode]. Prints one test: n, then n floor numbers in lo..hi.
# Modes: random (default), even (every value even), odd (every value odd),
#        negodd (about half the values are negative odd numbers), alt (even and odd take turns).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def pick(parity):
    # a value in lo..hi with x % 2 == parity (Python %, so -3 % 2 == 1)
    while True:
        v = rng.randint(lo, hi)
        if v % 2 == parity:
            return v


def neg_odd():
    top = min(hi, -1)
    while True:
        v = rng.randint(lo, top)
        if v % 2 == 1:
            return v


a = []
for i in range(n):
    if mode == "even":
        a.append(pick(0))
    elif mode == "odd":
        a.append(pick(1))
    elif mode == "negodd":
        a.append(neg_odd() if rng.random() < 0.5 else rng.randint(lo, hi))
    elif mode == "alt":
        a.append(pick(i % 2))
    else:
        a.append(rng.randint(lo, hi))
print(n)
print(" ".join(map(str, a)))
