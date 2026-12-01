# Args: seed n q minlen maxlen alpha mode. Prints one test: "n q", the n wall words, the q called words.
# Words use the first `alpha` letters of a..z, lengths minlen..maxlen.
# Modes:
#   random - random wall words; half of the calls are shuffles of a wall word, half are random
#   tens   - words of 2 or 3 letters where one letter appears 10 to 12 times (counts like 1 and 11)
#   same   - every wall word is a shuffle of 1 base word; most calls are shuffles of it too
#   none   - wall words use a..m only, calls use n..z only: every answer is 0
# The caller keeps the total length of all words within 6 * 10^5.
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lo, hi, alpha = (int(x) for x in args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]


def rand_word(pool=letters):
    return "".join(rng.choice(pool) for _ in range(rng.randint(lo, hi)))


def shuffled(w):
    c = list(w)
    rng.shuffle(c)
    return "".join(c)


def tens_word():
    a, b = rng.sample(letters, 2)
    x = rng.choice([1, 2, 10, 11, 12])
    y = rng.choice([1, 2, 10, 11, 12])
    w = a * x + b * y
    if rng.random() < 0.3:
        w += rng.choice(letters)
    return shuffled(w)


if mode == "tens":
    wall = [tens_word() for _ in range(n)]
    calls = [shuffled(rng.choice(wall)) if rng.random() < 0.5 else tens_word() for _ in range(q)]
elif mode == "same":
    base = rand_word()
    wall = [shuffled(base) for _ in range(n)]
    calls = [shuffled(base) if rng.random() < 0.8 else rand_word() for _ in range(q)]
elif mode == "none":
    wall = [rand_word("abcdefghijklm") for _ in range(n)]
    calls = [rand_word("nopqrstuvwxyz") for _ in range(q)]
else:
    wall = [rand_word() for _ in range(n)]
    calls = [shuffled(rng.choice(wall)) if rng.random() < 0.5 else rand_word() for _ in range(q)]
print(n, q)
print(" ".join(wall))
print(" ".join(calls))
