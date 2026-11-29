# Args: seed n k [mode]. Prints one test: a word of n lowercase letters built from k chosen letters.
# Modes: random (default: k letters picked at random), pangram (every letter at least once; needs n >= 26),
#        noz (k letters, never 'z'), onlyz (only 'z' is missing; needs n >= 25), first (the word uses the first k letters).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
alphabet = "abcdefghijklmnopqrstuvwxyz"
if mode == "pangram":
    pool = list(alphabet)
elif mode == "noz":
    pool = rng.sample(alphabet[:25], k)
elif mode == "onlyz":
    pool = list(alphabet[:25])
elif mode == "first":
    pool = list(alphabet[:k])
else:
    pool = rng.sample(alphabet, k)
word = pool[:] if n >= len(pool) else []
while len(word) < n:
    word.append(rng.choice(pool))
rng.shuffle(word)
print("".join(word[:n]))
