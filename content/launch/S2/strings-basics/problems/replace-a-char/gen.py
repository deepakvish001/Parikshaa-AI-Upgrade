# Args: seed n [mode]. Prints one test: a word of n letters and digits, then a line "x y".
# Modes: random (default, few kinds of characters so x appears often), dense (almost every character is x),
#        none (x never appears), end (the word ends with x), case (x is a letter and its other case
#        also appears), same (x equals y), mixed (any letters and digits).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"
ALL = LOWER + LOWER.upper() + "0123456789"
x = rng.choice(ALL)
y = rng.choice([ch for ch in ALL if ch != x])
if mode == "dense":
    word = [x if rng.random() < 0.9 else rng.choice(ALL) for _ in range(n)]
elif mode == "none":
    word = [rng.choice([ch for ch in ALL if ch != x]) for _ in range(n)]
elif mode == "case":
    x = rng.choice(LOWER)
    pool = [x, x.upper(), y, rng.choice(ALL)]
    word = [rng.choice(pool) for _ in range(n)]
elif mode == "mixed":
    word = [rng.choice(ALL) for _ in range(n)]
else:
    pool = [x, y] + [rng.choice(ALL) for _ in range(3)]
    word = [rng.choice(pool) for _ in range(n)]
if mode == "same":
    y = x
if mode == "end":
    word[-1] = x
print("".join(word))
print(x + " " + y)
