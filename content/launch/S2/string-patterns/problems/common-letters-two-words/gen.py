# Args: seed t lo hi [mode]. Prints one test: t lines, each with two words of length lo..hi
# (all words together <= 200000 letters).
# Modes: random (default: letters from a pool of 8, so words share some letters),
#        disjoint (the two words use different halves of the alphabet: the answer is NONE),
#        shuffle (b is a reordering of a), repeats (each word uses only 2 or 3 letters, many times),
#        full (every letter a-z is in both words), wide (letters from all 26).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyz"


def word(pool, n):
    return "".join(rng.choice(pool) for _ in range(n))


def pair():
    n1, n2 = rng.randint(lo, hi), rng.randint(lo, hi)
    if mode == "disjoint":
        cut = rng.randint(1, 25)
        letters = list(LETTERS)
        rng.shuffle(letters)
        return word(letters[:cut], n1), word(letters[cut:], n2)
    if mode == "shuffle":
        a = word(rng.sample(LETTERS, rng.randint(1, 26)), n1)
        b = list(a)
        rng.shuffle(b)
        return a, "".join(b)
    if mode == "repeats":
        pool = rng.sample(LETTERS, 4)
        return word(pool[:3], n1), word(pool[1:], n2)
    if mode == "full":
        def full(n):
            w = list(LETTERS) + [rng.choice(LETTERS) for _ in range(max(0, n - 26))]
            rng.shuffle(w)
            return "".join(w)
        return full(n1), full(n2)
    if mode == "wide":
        return word(LETTERS, n1), word(LETTERS, n2)
    pool = rng.sample(LETTERS, 8)
    return word(pool, n1), word(pool, n2)


print(t)
for _ in range(t):
    a, b = pair()
    print(a, b)
