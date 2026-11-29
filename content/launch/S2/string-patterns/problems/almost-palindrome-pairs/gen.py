# Args: seed t lo hi [mode]. Prints one test: t words, each of length lo..hi (all words together <= 500000).
# Modes: random (default: letters from a pool of 4), pal (already a palindrome), near (a palindrome with
#        1 to 3 letters changed), allbad (every mirror pair differs), rightbig (in every differing pair the
#        right letter is the bigger one, so copying the right letter is wrong), wide (letters from all 26).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LETTERS = "abcdefghijklmnopqrstuvwxyz"


def pal(n, pool):
    half = [rng.choice(pool) for _ in range(n // 2)]
    mid = [rng.choice(pool)] if n % 2 else []
    return half + mid + half[::-1]


def word(n):
    pool = rng.sample(LETTERS, 4)
    if mode == "pal":
        return pal(n, pool)
    if mode == "near":
        s = pal(n, pool)
        for _ in range(rng.randint(1, 3)):
            p = rng.randrange(n)
            s[p] = rng.choice(LETTERS)
        return s
    if mode in ("allbad", "rightbig"):
        s = [""] * n
        for i in range(n // 2):
            a, b = rng.sample(LETTERS, 2)
            if mode == "rightbig" and a > b:
                a, b = b, a
            s[i], s[n - 1 - i] = a, b
        if n % 2:
            s[n // 2] = rng.choice(LETTERS)
        return s
    if mode == "wide":
        return [rng.choice(LETTERS) for _ in range(n)]
    return [rng.choice(pool) for _ in range(n)]


print(t)
for _ in range(t):
    print("".join(word(rng.randint(lo, hi))))
