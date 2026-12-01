# Args: seed n mode. Prints one test. Words may repeat.
# Modes:
#   small   - random alphabet, words of 1..3 letters from 3 letters: many prefixes and repeats (brute checks these)
#   random  - random alphabet, words of 1..20 letters
#   prefix  - random alphabet, every word is a prefix of 1 of a few long words ("k", "kq", "kqz", ...)
#   same    - random alphabet, every word starts with the same 2 letters (the first letter never decides)
#   reverse - the alphabet z..a; words of 1..20 letters
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

letters = list(string.ascii_lowercase)
if mode == "reverse":
    alphabet = letters[::-1]
else:
    alphabet = letters[:]
    rng.shuffle(alphabet)

words = []
if mode == "prefix":
    bases = ["".join(rng.choice(alphabet[:4]) for _ in range(20)) for _ in range(3)]
    for _ in range(n):
        b = rng.choice(bases)
        words.append(b[: rng.randint(1, 20)])
else:
    for _ in range(n):
        if mode == "small":
            pool = alphabet[:3]
            w = "".join(rng.choice(pool) for _ in range(rng.randint(1, 3)))
        elif mode == "same":
            w = alphabet[5] + alphabet[9] + "".join(rng.choice(letters) for _ in range(rng.randint(0, 18)))
        else:
            w = "".join(rng.choice(letters) for _ in range(rng.randint(1, 20)))
        words.append(w)
print("".join(alphabet))
print(n)
print("\n".join(words))
