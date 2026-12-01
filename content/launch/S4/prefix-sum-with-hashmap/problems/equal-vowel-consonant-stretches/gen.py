# Args: seed n mode. Prints one test: n, then a string s of n lowercase letters.
# Modes:
#   random - every letter uniform in a..z (about 5 vowels in 26 letters: few smooth chunks)
#   half   - a vowel or a consonant with chance 1/2 each, letters random inside each kind
#   alt    - consonant, vowel, consonant, vowel, ...: every even-length chunk is smooth, so the
#            answer is about n^2 / 4 (about 10^10 for n = 2 * 10^5, more than a 32-bit int)
#   vowels - only vowels: the answer is 0
#   cons   - only consonants: the answer is 0
#   blocks - a block of k vowels, then k consonants, repeated
#   words  - food words glued together (samosa, jalebi, ...), cut to n letters
#   walk   - a balance that stays near 0: when vowels lead, a consonant is likelier, and back
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = "aeiou"
C = "bcdfghjklmnpqrstvwxyz"
WORDS = ["samosa", "jalebi", "kachori", "dhokla", "poha", "idli", "dosa", "vada", "upma",
         "chutney", "rasgulla", "laddoo", "halwa", "paratha", "biryani", "rajma", "chai"]

if mode == "half":
    s = [rng.choice(V) if rng.random() < 0.5 else rng.choice(C) for _ in range(n)]
elif mode == "alt":
    s = [rng.choice(C) if i % 2 == 0 else rng.choice(V) for i in range(n)]
elif mode == "vowels":
    s = [rng.choice(V) for _ in range(n)]
elif mode == "cons":
    s = [rng.choice(C) for _ in range(n)]
elif mode == "blocks":
    k = rng.randint(1, 5)
    s = [rng.choice(V) if (i // k) % 2 == 0 else rng.choice(C) for i in range(n)]
elif mode == "words":
    s = []
    while len(s) < n:
        s += list(rng.choice(WORDS))
    s = s[:n]
elif mode == "walk":
    s = []
    b = 0
    for _ in range(n):
        p = 0.5 - 0.1 * max(-4, min(4, b))
        if rng.random() < p:
            s.append(rng.choice(V))
            b += 1
        else:
            s.append(rng.choice(C))
            b -= 1
else:
    s = [rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n)]
print(n)
print("".join(s))
