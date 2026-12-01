# Args: seed n k mode. Prints one test: the line s (n lowercase letters), then k.
# Modes:
#   random   - every letter uniform in a..z
#   heavy    - about half the letters are vowels
#   ylots    - many y next to vowels: counting y as a vowel changes the answer
#   tie      - a block of k letters repeated: every piece has the same count (start 1 wins)
#   lastbest - consonants and a few vowels, the last k letters are all vowels
#   novowel  - no vowels at all (and many y): the answer is 0 1
#   allvowel - only vowels: the answer is k 1
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
V = "aeiou"
C = "bcdfghjklmnpqrstvwxyz"
ALL = "abcdefghijklmnopqrstuvwxyz"


def pick(p_vowel, cons=C):
    return rng.choice(V) if rng.random() < p_vowel else rng.choice(cons)


if mode == "heavy":
    s = [pick(0.5) for _ in range(n)]
elif mode == "ylots":
    s = [pick(0.35, "yyyyyyyybcdkmrst") for _ in range(n)]
elif mode == "tie":
    block = [pick(0.4) for _ in range(k)]
    s = [block[i % k] for i in range(n)]
elif mode == "lastbest":
    s = [pick(0.2) for _ in range(n - k)] + [rng.choice(V) for _ in range(k)]
elif mode == "novowel":
    s = [rng.choice(C + "yyyy") for _ in range(n)]
elif mode == "allvowel":
    s = [rng.choice(V) for _ in range(n)]
else:
    s = [rng.choice(ALL) for _ in range(n)]
print("".join(s))
print(k)
