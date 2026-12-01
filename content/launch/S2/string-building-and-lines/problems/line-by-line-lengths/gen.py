# Args: seed n maxlen [mode]. Prints one test: n, then n lines of 0..maxlen characters (total <= 700000).
# Modes: random (default: some empty lines, 1-3 spaces between words, some lines start with spaces),
#        noempty (no empty line), empty (every line empty), ties (many lines share the longest length),
#        spaces (few words, long runs of spaces), fixed (every line has exactly maxlen characters).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxlen = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
PUNCT = ".,!?-:"
budget = 700000


def text(length, gap):
    # Words and spaces, exactly `length` characters, never ending with a space.
    if length == 0:
        return ""
    s = []
    if mode != "fixed" and rng.random() < 0.2:
        s.append(" " * rng.randint(1, gap))
    size = sum(map(len, s))
    while size < length:
        w = "".join(rng.choice(LETTERS) for _ in range(rng.randint(1, 8)))
        if rng.random() < 0.2:
            w += rng.choice(PUNCT)
        s.append(w)
        s.append(" " * rng.randint(1, gap))
        size += len(w) + len(s[-1])
    line = "".join(s)[:length]
    if line.endswith(" "):
        line = line[:-1] + rng.choice(LETTERS)
    if line.strip() == "":
        line = rng.choice(LETTERS) * length
    return line


tie_len = maxlen
lines = []
used = 0
for k in range(n):
    cap = min(maxlen, budget - used)
    if mode == "empty":
        L = 0
    elif mode == "fixed":
        L = cap
    elif mode == "ties":
        L = min(cap, rng.choice([tie_len, tie_len, tie_len - 1, max(0, tie_len // 2)]))
    elif mode == "noempty":
        L = rng.randint(min(1, cap), cap)
    else:
        L = 0 if rng.random() < 0.2 else rng.randint(0, cap)
    gap = 12 if mode == "spaces" else 3
    lines.append(text(L, gap))
    used += len(lines[-1])
print(str(n))
for line in lines:
    print(line)
