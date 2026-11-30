# Args: seed t lo hi [mode]. Prints one test: t codes, each with lo..hi pairs (the total length stays <= 2000).
# Modes: random (default: numbers 1..99), small (numbers 1..9 only), big (numbers 10..99 only),
#        zero (numbers that end in 0, like 10, 40, 90), repeat (the same letter often in two pairs in a row),
#        full (the total length of every code is exactly 2000).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyz"
LIMIT = 2000


def number():
    if mode == "small":
        return rng.randint(1, 9)
    if mode in ("big", "full"):
        return rng.randint(10, 99)
    if mode == "zero":
        return rng.choice([10, 20, 30, 40, 50, 60, 70, 80, 90, rng.randint(1, 99)])
    return rng.randint(1, 99)


def code():
    k = rng.randint(lo, hi)
    parts, total, prev = [], 0, None
    while (len(parts) < k or mode == "full") and total < LIMIT:
        ch = prev if (mode == "repeat" and prev and rng.random() < 0.5) else rng.choice(LETTERS)
        num = min(number(), LIMIT - total)
        parts.append(ch + str(num))
        total += num
        prev = ch
    return "".join(parts)


print(t)
for _ in range(t):
    print(code())
