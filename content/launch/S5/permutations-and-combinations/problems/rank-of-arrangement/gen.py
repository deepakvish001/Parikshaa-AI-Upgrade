# Args: seed t nlo nhi mode. Prints one test: t words, each of n different letters
# (nlo <= n <= nhi).
# Modes:
#   random  the letters in a random order
#   sorted  the letters in increasing order (rank 1) or decreasing order (rank n!)
#   near    a sorted or reversed word with two letters swapped
#   late    the first half random, the last letters large: big ranks (aimed at counting up)
#   gaps    letters far apart in the alphabet (aimed at counting alphabet letters instead of
#           the letters of the word)
#   top     n = 20 and the first letters are the largest, the rest random: huge ranks that a
#           double cannot hold exactly
#   share   short and long words in turn over the same few letters (aimed at state kept from
#           one word to the next)
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
print(t)
for _ in range(t):
    n = rng.randint(nlo, nhi)
    w = rng.sample("abcdefghijklmnopqrstuvwxyz", n)
    if mode in ("sorted", "near"):
        w.sort(reverse=rng.random() < 0.5)
        if mode == "near" and n >= 2:
            i, j = rng.sample(range(n), 2)
            w[i], w[j] = w[j], w[i]
    elif mode == "late":
        w.sort()
        h = n // 2
        w = w[h:][::-1] + w[:h]
        rng.shuffle(w[: max(1, n // 3)])
    elif mode == "gaps":
        w = rng.sample("acegikmoqsuwyz" if n <= 14 else "abcdefghijklmnopqrstuvwxyz", n)
    elif mode == "top":
        w.sort(reverse=True)
        h = rng.randint(2, 4)
        rest = w[h:]
        rng.shuffle(rest)
        w = w[:h] + rest
    elif mode == "share":
        w = rng.sample("abcdefghij", rng.randint(min(nlo, 10), min(nhi, 10)))
    print("".join(w))
