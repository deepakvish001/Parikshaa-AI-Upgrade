# Args: seed n [mode]. Prints one test: a line of text of length n (codes 32..126, no space at either end)
# and, on the next line, the character c to count.
# Modes: words (default, letters in words with single spaces), case (the small and capital form of the
#        letter c both appear), symbols (any printable characters, c is a symbol such as . or *),
#        dense (almost every character is c), none (c never appears), end (the text ends with c).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "words"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"
LETTERS = LOWER + LOWER.upper()
SYMBOLS = ".*+?$^|\\()[]{}"


def words_text(pool):
    out = []
    while len(out) < n:
        out.extend(rng.choice(pool) for _ in range(rng.randint(1, 8)))
        out.append(" ")
    return out[:n]


if mode == "case":
    c = rng.choice(LETTERS)
    pool = [c, c.swapcase()] * 3 + list(LETTERS)
    text = words_text(pool)
elif mode == "symbols":
    c = rng.choice(SYMBOLS)
    text = [chr(rng.randint(32, 126)) for _ in range(n)]
elif mode == "dense":
    c = rng.choice(LOWER)
    text = [c if rng.random() < 0.9 else rng.choice(" " + LETTERS) for _ in range(n)]
elif mode == "none":
    c = rng.choice(LOWER)
    text = words_text([x for x in LETTERS if x != c])
else:
    c = rng.choice(LOWER)
    text = words_text(list(LETTERS))
if mode == "end":
    text[-1] = c
fill = [x for x in LETTERS if x != c] if mode == "none" else list(LETTERS)
for k in (0, len(text) - 1):
    if text[k] == " ":
        text[k] = rng.choice(fill)
for k in range(1, len(text)):
    if text[k] == " " and text[k - 1] == " " and mode not in ("symbols", "dense"):
        text[k] = rng.choice(fill)
print("".join(text))
print(c)
