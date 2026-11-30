# Args: seed n m mode. Prints one test: a word of n lowercase letters.
# Modes:
#   random  letters drawn from m different letters of the alphabet
#   heavy   one letter fills about half the word, the rest from m letters: many repeats
#   pairs   letters come in pairs (and one single if n is odd): aimed at the skip rule
#   desc    like random, but the word is written in decreasing order (input is not sorted)
# Every test is checked to have at most 70000 distinct arrangements.
import random
import sys
from collections import Counter
from math import factorial

args = sys.stdin.readline().split()
seed, n, m = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def arrangements(w):
    r = factorial(len(w))
    for c in Counter(w).values():
        r //= factorial(c)
    return r


while True:
    letters = rng.sample("abcdefghijklmnopqrstuvwxyz", m)
    if mode == "heavy":
        h = (n + 1) // 2
        w = [letters[0]] * h + [rng.choice(letters) for _ in range(n - h)]
    elif mode == "pairs":
        w = []
        while len(w) + 2 <= n:
            w += [rng.choice(letters)] * 2
        if len(w) < n:
            w.append(rng.choice(letters))
    else:
        w = [rng.choice(letters) for _ in range(n)]
    rng.shuffle(w)
    if mode == "desc":
        w.sort(reverse=True)
    if arrangements(w) <= 70000:
        break
print("".join(w))
