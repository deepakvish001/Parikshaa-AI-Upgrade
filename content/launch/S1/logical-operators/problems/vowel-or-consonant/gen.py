# Args: seed [mode]. Prints one lowercase letter.
# Modes: any (default), vowel, consonant, min (a), max (z).
import random
import sys

args = sys.stdin.readline().split()
seed = int(args[0])
mode = args[1] if len(args) > 1 else "any"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"
if mode == "min":
    c = "a"
elif mode == "max":
    c = "z"
elif mode == "vowel":
    c = rng.choice("aeiou")
elif mode == "consonant":
    c = rng.choice([x for x in letters if x not in "aeiou"])
else:
    c = rng.choice(letters)
print(c)
