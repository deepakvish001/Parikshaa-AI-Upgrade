# Args: seed n [mode]. Prints one test: one tweet line of n characters (n >= 1).
# Modes: random (default), upper (many capital vowels), y (many y and Y), spaces (two or three spaces in a row),
#        novowel (no vowels at all), allvowel (only the first and last characters are not vowels).
import random
import sys

args = sys.stdin.readline().split()
seed, n = map(int, args[:2])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
vowels = "aeiouAEIOU"
consonants = "bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ"
other = "0123456789!?,.:;'-#@&()"


def end_char():
    return rng.choice(consonants + other)


def inner():
    r = rng.random()
    if mode == "novowel":
        return rng.choice(consonants + other + "  ")
    if mode == "allvowel":
        return rng.choice(vowels)
    if mode == "y" and r < 0.3:
        return rng.choice("yY")
    if mode == "spaces" and r < 0.25:
        return " " * rng.randint(1, 3)
    if r < 0.15:
        return " "
    if r < 0.45:
        return rng.choice(vowels.upper() if mode == "upper" else vowels)
    if r < 0.85:
        return rng.choice(consonants)
    return rng.choice(other)


if n == 1:
    tweet = end_char()
else:
    parts = []
    size = 2
    while size < n:
        piece = inner()[: n - size]
        parts.append(piece)
        size += len(piece)
    tweet = end_char() + "".join(parts) + end_char()
print(tweet)
