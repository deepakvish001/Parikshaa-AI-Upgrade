# Args: seed n mode [k]. Prints one test: one line of exactly n characters (1 <= n <= 100000),
# not starting or ending with a space.
# Modes: mixed (default: random letters of both cases, digits, spaces and punctuation),
#        pangram (every letter is there, in random case), missing (every letter but k of them,
#        repeated many times so the line is long), upper (like missing, but only capitals),
#        noletters (digits, spaces and punctuation only).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mixed"
k = int(args[3]) if len(args) > 3 else 0
rng = random.Random(seed)
LOW = "abcdefghijklmnopqrstuvwxyz"
JUNK = "0123456789 ,.!?;:'-()\"@#&*+/="


def case(ch):
    return ch.upper() if rng.random() < 0.5 else ch


if mode == "noletters":
    chars = [rng.choice(JUNK) for _ in range(n)]
elif mode in ("pangram", "missing", "upper"):
    keep = list(LOW)
    rng.shuffle(keep)
    keep = keep[k:] if mode != "pangram" else keep
    must = list(keep)
    chars = []
    while len(chars) < n:
        if rng.random() < 0.2:
            chars.append(rng.choice(JUNK))
        else:
            chars.append(rng.choice(keep))
    # make sure every kept letter is there at least once (n must allow it)
    pos = rng.sample(range(n), min(n, len(must)))
    for p, ch in zip(pos, must):
        chars[p] = ch
    if mode == "upper":
        chars = [ch.upper() for ch in chars]
    else:
        chars = [case(ch) for ch in chars]
else:
    chars = []
    for _ in range(n):
        r = rng.random()
        chars.append(rng.choice(LOW) if r < 0.4 else rng.choice(LOW).upper() if r < 0.7 else rng.choice(JUNK))
for end in (0, n - 1):
    if chars[end] == " ":
        chars[end] = "."
print("".join(chars))
