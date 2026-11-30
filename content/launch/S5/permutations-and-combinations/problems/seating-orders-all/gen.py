# Args: seed n [mode]. Prints one test: n distinct guest names (1 to 4 lowercase letters).
# Modes: pool (default, nicknames from a list), letters (single letters, shuffled),
#        sorted (names in dictionary order), rev (names in reverse dictionary order),
#        long (4-letter names only; n <= 7). For n = 8 the names are trimmed to at most 14 letters in all.
import random
import sys

POOL = ["om", "jo", "ru", "tu", "mo", "ki", "bo", "pi", "anu", "jai", "ved", "ira", "sia", "dev", "raj", "uma",
        "tej", "ria", "adi", "ravi", "esha", "neel", "tara", "moni", "kavi", "rani", "isha", "yash", "ojas", "puja",
        "zoya", "amit", "sita", "gita", "lata", "hari"]
LONG = [p for p in POOL if len(p) == 4]

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "pool"
rng = random.Random(seed)

if mode == "letters":
    names = rng.sample("abcdefghijklmnopqrstuvwxyz", n)
elif mode == "long":
    names = rng.sample(LONG, n)
else:
    names = rng.sample(POOL, n)
    if n == 8:
        short = [p for p in POOL if len(p) <= 2 and p not in names]
        rng.shuffle(short)
        short = [c for c in "xqwvz" if c not in names] + short
        while sum(map(len, names)) > 14:
            k = max(range(n), key=lambda x: len(names[x]))
            names[k] = short.pop()
    if mode == "sorted":
        names.sort()
    elif mode == "rev":
        names.sort(reverse=True)
assert len(set(names)) == n and (n < 8 or sum(map(len, names)) <= 14)
print(n)
print(" ".join(names))
