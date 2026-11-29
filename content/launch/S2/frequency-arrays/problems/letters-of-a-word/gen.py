# Args: seed n [mode]. Prints one test: a word of n lowercase letters.
# Modes: random (default), few (letters from a pool of 3), single (one letter n times),
#        allletters (every letter a..z at least once, n >= 26), az (only 'a' and 'z', 'z' first),
#        reverse (letters from z down to a, so the first-seen order is the opposite of a..z).
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
letters = string.ascii_lowercase
if mode == "few":
    pool = rng.sample(letters, 3)
    w = [rng.choice(pool) for _ in range(n)]
elif mode == "single":
    w = [rng.choice(letters)] * n
elif mode == "allletters":
    w = list(letters) + [rng.choice(letters) for _ in range(n - 26)]
    rng.shuffle(w)
elif mode == "az":
    w = ["z"] + [rng.choice("az") for _ in range(n - 1)]
elif mode == "reverse":
    w = sorted((rng.choice(letters) for _ in range(n)), reverse=True)
else:
    w = [rng.choice(letters) for _ in range(n)]
print("".join(w))
