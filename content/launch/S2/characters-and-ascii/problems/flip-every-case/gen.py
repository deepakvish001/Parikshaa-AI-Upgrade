# Args: seed n [mode]. Prints one test: one line of n characters that does not start or end with a space.
# Modes: random (default: letters, digits, punctuation and spaces), letters (letters and spaces only),
#        others (mostly digits, punctuation and spaces), spacey (many words, some double spaces),
#        upper (capital letters and spaces).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LET = string.ascii_letters
OTHER = string.digits + "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"
if mode == "letters":
    pool = LET * 3 + " "
elif mode == "others":
    pool = OTHER + "  " + "aZ"
elif mode == "spacey":
    pool = LET + "    "
elif mode == "upper":
    pool = string.ascii_uppercase * 2 + " "
else:
    pool = LET * 2 + OTHER + "     "
s = [rng.choice(pool) for _ in range(n)]
s[0] = rng.choice(LET)
s[-1] = rng.choice(LET + OTHER)
print("".join(s))
