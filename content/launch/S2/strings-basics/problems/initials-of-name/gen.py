# Args: seed t lo hi [mode]. Prints one test: t names, each with lo..hi words (2 <= lo <= hi <= 10).
# Modes: random (default: 1-3 spaces between words, 0-2 spaces before the first word, mixed case),
#        single (exactly one space, no leading spaces), caps (every word starts with a capital),
#        wide (many spaces), long (long words, up to the 200 character limit).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"


def word(maxlen):
    n = rng.randint(1, maxlen)
    w = [rng.choice(LOWER) for _ in range(n)]
    r = rng.random()
    if mode == "caps" or r < 0.4:
        w[0] = w[0].upper()
    elif r < 0.5:
        w = [c.upper() for c in w]
    return "".join(w)


lines = [str(t)]
for _ in range(t):
    k = rng.randint(lo, hi)
    maxlen = 17 if mode == "long" else 9
    while True:
        words = [word(maxlen) for _ in range(k)]
        if mode == "single":
            line = " ".join(words)
        else:
            top = 6 if mode == "wide" else 3
            line = " " * rng.randint(0, 2 if mode != "wide" else 5)
            for j, w in enumerate(words):
                if j > 0:
                    line += " " * rng.randint(1, top)
                line += w
        if len(line) <= 200:
            break
    lines.append(line)
print("\n".join(lines))
