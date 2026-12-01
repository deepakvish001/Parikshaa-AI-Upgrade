# Args: seed t lo hi [mode]. Prints one test: t words, each of length lo..hi (all words together <= 500000).
# Modes: yes (default: at most one letter has an odd count, letters shuffled),
#        odd (like yes, but the length is odd, so exactly one letter is in the middle),
#        no (two odd letters for an even length, three for an odd length: the answer is NO),
#        same (one letter only), random (letters picked freely from a pool of k letters, k = 2..6),
#        wide (like yes, with letters from all 26).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "yes"
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyz"


def can(n, pool, odd_count):
    # n letters with exactly odd_count letters of odd count (odd_count has the parity of n)
    odds = rng.sample(pool, odd_count) if odd_count <= len(pool) else list(pool[:odd_count])
    w = list(odds)
    while len(w) < n:
        c = rng.choice(pool)
        w += [c, c]
    w = w[:n]
    rng.shuffle(w)
    return "".join(w)


def word(n):
    pool = rng.sample(LETTERS, rng.randint(2, 6)) if mode != "wide" else list(LETTERS)
    if mode == "same":
        return rng.choice(LETTERS) * n
    if mode == "random":
        return "".join(rng.choice(pool) for _ in range(n))
    if mode == "no" and n >= 2:
        k = 2 if n % 2 == 0 else 3
        if n < k:
            k = 2 if n >= 2 else 1
        pool = rng.sample(LETTERS, max(k, len(pool)))
        return can(n, pool, k)
    if mode == "odd" and n % 2 == 0:
        n = n - 1 if n > 1 else 1
    return can(n, pool, n % 2)


print(t)
for _ in range(t):
    print(word(rng.randint(lo, hi)))
