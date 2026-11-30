# Args: seed words minlen maxlen maxgap edges [mode]. Prints one test: one line of words.
# words: how many words (the generator stops early so the line stays within 10^5 characters).
# Each word has minlen..maxlen letters; between two words there are 1..maxgap spaces;
# edges: up to that many spaces before the first word and after the last (0 = none).
# Modes: random (default), oneletter (one-letter words, single spaces), longword (one word of minlen letters
#        with exactly `edges` spaces on each side), sameword (every word is the same), longlast (like random, then one longer word at the very end, no space after it)
import random
import sys

args = sys.stdin.readline().split()
seed, words, lo, hi, maxgap, edges = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
LIMIT = 100000
ALPHA = "abcdefghijklmnopqrstuvwxyz"


def word(n):
    return "".join(rng.choice(ALPHA) for _ in range(n))


if mode == "longword":
    line = " " * edges + word(lo) + " " * edges
else:
    lead = " " * rng.randint(0, edges)
    trail = " " * rng.randint(0, edges)
    parts = []
    size = len(lead) + len(trail)
    same = word(rng.randint(lo, hi))
    for k in range(words):
        if mode == "oneletter":
            w, gap = rng.choice(ALPHA), 1
        elif mode == "sameword":
            w, gap = same, rng.randint(1, maxgap)
        else:
            w, gap = word(rng.randint(lo, hi)), rng.randint(1, maxgap)

        add = len(w) + (gap if parts else 0)
        if size + add > LIMIT:
            break
        if parts:
            parts.append(" " * gap)
        parts.append(w)
        size += add
    line = lead + "".join(parts) + trail
if mode == "longlast":
    line = line.rstrip(" ") + " " + word(hi + 1)
print(line)
