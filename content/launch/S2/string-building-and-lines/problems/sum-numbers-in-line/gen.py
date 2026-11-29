# Args: seed t kmax maxval pnum [mode]. Prints one test: t lines of 1..kmax words each.
# A word is a number (0..maxval, no leading zeros) with chance pnum percent, else a word with
# letters (and sometimes digits inside, like a12 or 12b). The whole input stays under 800000
# characters. Modes: random (default), tricky (most non-numbers have digits inside),
#                    big (numbers close to maxval), full (every line has exactly kmax words).
import random
import sys

args = sys.stdin.readline().split()
seed, t, kmax, maxval, pnum = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"
DIG = "0123456789"


def number():
    if mode == "big":
        return str(rng.randint(max(0, maxval - maxval // 100), maxval))
    return str(rng.randint(0, maxval))


def word():
    letters = "".join(rng.choice(LOWER) for _ in range(rng.randint(1, 6)))
    if rng.random() < (0.8 if mode == "tricky" else 0.2):
        digits = "".join(rng.choice(DIG) for _ in range(rng.randint(1, 5)))
        shape = rng.randint(0, 2)
        if shape == 0:
            return letters + digits
        if shape == 1:
            return digits + letters
        return letters[:1] + digits + letters[1:] if len(letters) > 1 else digits + letters + digits
    return letters


budget = 790000 - len(str(t)) - 1
lines = [str(t)]
for q in range(t):
    left = t - q - 1
    room = budget - 15 * left  # keep room for one word (up to 14 characters with its new line) per later line
    k = kmax if mode == "full" else rng.randint(1, kmax)
    toks = []
    size = 0
    for _ in range(k):
        w = number() if rng.randint(1, 100) <= pnum else word()
        extra = len(w) + (1 if toks else 0)
        if toks and size + extra > room:
            break
        toks.append(w)
        size += extra
    line = " ".join(toks)
    budget -= len(line) + 1
    lines.append(line)
print("\n".join(lines))
