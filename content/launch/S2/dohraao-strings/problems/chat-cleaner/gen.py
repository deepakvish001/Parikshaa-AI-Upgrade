# Args: seed length [mode]. Prints one test: one chat line of about `length` characters.
# Modes: random (default, gaps of 1..4 spaces), bigruns (gaps up to 60 spaces), single (single spaces only),
#        upper (letters all capitals), noletters (digits and punctuation only), oneword (no space at all).
import random
import sys

args = sys.stdin.readline().split()
seed, length = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
punct = "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"
lower = "abcdefghijklmnopqrstuvwxyz"
upper = lower.upper()
digits = "0123456789"


def ch():
    if mode == "noletters":
        return rng.choice(digits + punct)
    if mode == "upper":
        pool = upper * 4 + digits + punct
    else:
        pool = lower * 2 + upper * 2 + digits + punct
    return rng.choice(pool)


def word():
    return "".join(ch() for _ in range(rng.randint(1, 9)))


if mode == "oneword":
    line = "".join(ch() for _ in range(length))
else:
    parts = [word()]
    total = len(parts[0])
    while total < length:
        if mode == "bigruns":
            gap = rng.randint(1, 60)
        elif mode == "single":
            gap = 1
        else:
            gap = rng.randint(1, 4)
        w = word()
        if total + gap + len(w) > length:
            break
        parts.append(" " * gap + w)
        total += gap + len(w)
    line = "".join(parts)
print(line)
