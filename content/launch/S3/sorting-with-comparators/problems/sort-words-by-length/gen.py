# Args: seed n mode. Prints one test.
# Modes: random (lengths 1..15, letters a..z), short (lengths 1..3 from a, b, c: many repeats),
# samelen (every word has 5 letters, so the dictionary order decides everything),
# reverse (the input is in the reverse of the answer), dict (the input is in dictionary order),
# long (every word has 14 or 15 letters).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
L = "abcdefghijklmnopqrstuvwxyz"


def word(lo, hi, letters=L):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


if mode == "short":
    w = [word(1, 3, "abc") for _ in range(n)]
elif mode == "samelen":
    w = [word(5, 5) for _ in range(n)]
elif mode == "long":
    w = [word(14, 15) for _ in range(n)]
else:
    w = [word(1, 15) for _ in range(n)]
    if mode == "reverse":
        w.sort(key=lambda s: (len(s), s), reverse=True)
    elif mode == "dict":
        w.sort()
print(n)
print(" ".join(w))
