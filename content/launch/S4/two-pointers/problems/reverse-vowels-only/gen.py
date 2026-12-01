# Args: seed n mode. Prints one test: "n", then a sign of n letters.
# Modes:
#   random  - each letter is a vowel with chance 2/5, in a random case
#   lower   - like random, all small letters
#   upper   - like random, all capital letters
#   mixed   - small consonants, but every vowel is a capital (catches a check for small vowels only)
#   novowel - only consonants (the sign does not change)
#   allvowel- only vowels, random case (the whole sign is reversed)
#   lopsided- vowels packed in the first fifth, consonants after, a few vowels at the very end
#             (the two pointers move at very different speeds)
#   pal     - a random palindrome: reversing everything looks right but the vowel order is still checked
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
V = "aeiou"
C = "bcdfghjklmnpqrstvwxyz"


def letter(pv, case):
    c = rng.choice(V) if rng.random() < pv else rng.choice(C)
    if case == "upper" or (case == "random" and rng.random() < 0.5):
        c = c.upper()
    return c


if mode == "lower":
    s = [letter(0.4, "lower") for _ in range(n)]
elif mode == "upper":
    s = [letter(0.4, "upper") for _ in range(n)]
elif mode == "mixed":
    s = [letter(0.4, "lower") for _ in range(n)]
    s = [c.upper() if c in V else c for c in s]
elif mode == "novowel":
    s = [rng.choice(C + C.upper()) for _ in range(n)]
elif mode == "allvowel":
    s = [letter(1.0, "random") for _ in range(n)]
elif mode == "lopsided":
    head = n // 5
    s = [letter(0.9, "random") for _ in range(head)] + [letter(0.0, "random") for _ in range(n - head)]
    for k in range(min(3, n - head)):
        s[n - 1 - 2 * k if n - 1 - 2 * k >= head else n - 1] = rng.choice(V + V.upper())
elif mode == "pal":
    half = [letter(0.4, "random") for _ in range((n + 1) // 2)]
    s = half + half[:n // 2][::-1]
else:
    s = [letter(0.4, "random") for _ in range(n)]
print(n)
print("".join(s))
