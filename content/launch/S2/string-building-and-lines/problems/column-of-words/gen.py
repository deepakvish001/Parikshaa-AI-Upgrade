# Args: seed n maxw [mode]. Prints one test: n lines, each with 1..maxw lowercase words
# (all lines together have at most 400000 characters).
# Modes: random (default: 1-3 spaces between words, some spaces at the start or end),
#        single (exactly one space between words, none at the ends), ragged (each line has
#        either 1 word or maxw words), equal (every line has maxw words),
#        wide (line 1 has maxw words of one letter with single spaces, every other line has 1 word).
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxw = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"
BUDGET = 400000
used = 0


def word(maxlen):
    return "".join(rng.choice(LOWER) for _ in range(rng.randint(1, maxlen)))


lines = []
for k in range(n):
    left = BUDGET - used - 2 * (n - k - 1)
    if mode == "wide":
        cnt = maxw if k == 0 else 1
        maxlen, gap, ends = 1, 1, False
    else:
        if mode == "equal":
            cnt = maxw
        elif mode == "ragged":
            cnt = rng.choice([1, maxw])
        else:
            cnt = rng.randint(1, maxw)
        maxlen = 6
        gap = 1 if mode in ("single", "equal") else 3
        ends = mode not in ("single", "equal")
    pieces = []
    size = 0
    if ends and left >= 10 and rng.random() < 0.2:
        pieces.append(" " * rng.randint(1, 3))
        size += len(pieces[-1])
    for j in range(cnt):
        sep = " " * rng.randint(1, gap) if j > 0 else ""
        w = word(maxlen)
        if j > 0 and size + len(sep) + len(w) > left:
            break
        if j == 0 and size + len(w) > left:
            w = w[: max(1, left - size)]
        pieces.append(sep + w)
        size += len(sep) + len(w)
    if ends and rng.random() < 0.2 and size + 2 <= left:
        pieces.append(" " * rng.randint(1, 2))
        size += len(pieces[-1])
    used += size
    lines.append("".join(pieces))
print(n)
print("\n".join(lines))
