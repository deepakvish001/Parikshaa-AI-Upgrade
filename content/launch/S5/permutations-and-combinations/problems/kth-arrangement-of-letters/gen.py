# Args: seed t nlo nhi mode. Prints one test: t queries, each a word of n different
# letters (nlo <= n <= nhi) and a number k with 1 <= k <= n!.
# Modes:
#   random  k uniform in 1..n!
#   edges   k is 1, n!, or next to a block border: m * (n - 1)! and m * (n - 1)! + 1
#   big     k is in the top half of 1..n! (huge k: aimed at stepping k - 1 times)
#   shuffle like random, and the letters are written in a shuffled order
import random
import sys
from math import factorial

args = sys.stdin.readline().split()
seed, t, nlo, nhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
print(t)
for _ in range(t):
    n = rng.randint(nlo, nhi)
    letters = rng.sample("abcdefghijklmnopqrstuvwxyz", n)
    if mode != "shuffle":
        letters.sort(reverse=rng.random() < 0.3)
    f = factorial(n)
    if mode == "edges":
        b = factorial(n - 1)
        m = rng.randint(1, n)
        k = rng.choice([1, f, m * b, min(f, m * b + 1), max(1, m * b - 1)])
    elif mode == "big":
        k = rng.randint(max(1, f // 2), f)
    else:
        k = rng.randint(1, f)
    print("".join(letters), k)
