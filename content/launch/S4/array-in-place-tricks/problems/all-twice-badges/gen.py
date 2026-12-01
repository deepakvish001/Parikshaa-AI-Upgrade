# Args: seed n d mode. Prints one test: "n", then n card scans c[1..n], each from 1 to n,
# where exactly d card numbers appear twice and n - 2d appear once (so 0 <= 2d <= n).
# Size note: n is at most 10^5, so the input (at most 7 bytes per number) stays under 700 KB.
# Modes:
#   shuffle  - the n scans in random order
#   sorted   - the scans in increasing order (each repeated card's 2 scans side by side)
#   adjacent - random order of cards, but the 2 scans of a repeated card side by side
#   desc     - every card once in random order, then the second scans of the repeated cards in
#              decreasing order: the repeats are discovered from largest to smallest
import random
import sys

args = sys.stdin.readline().split()
seed, n, d = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "shuffle"
rng = random.Random(seed)
d = max(0, min(d, n // 2))
cards = rng.sample(range(1, n + 1), n - d)  # n - d different cards are used
twice = cards[:d]
once = cards[d:]

if mode == "sorted":
    c = sorted(twice + twice + once)
elif mode == "adjacent":
    groups = [[v, v] for v in twice] + [[v] for v in once]
    rng.shuffle(groups)
    c = [v for g in groups for v in g]
elif mode == "desc":
    first = twice + once
    rng.shuffle(first)
    c = first + sorted(twice, reverse=True)
else:
    c = twice + twice + once
    rng.shuffle(c)
print(n)
print(" ".join(map(str, c)))
