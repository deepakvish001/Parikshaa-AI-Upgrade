# Args: seed n q mode. Prints one test: "n q", the string s, then q lines "l r".
# Modes (letters / questions):
#   random  - letters a..z uniform; l <= r uniform
#   vowels  - about 70% vowels; l <= r uniform
#   yheavy  - many 'y' letters next to real vowels; l <= r uniform (catches counting 'y')
#   none    - consonants only, 'y' included, so every answer is 0
#   wide    - letters a..z; every question covers almost the whole board (the most work)
#   point   - letters a..z; every question is a single letter, l == r
#   ends    - letters a..z; questions touch letter 1 or letter n
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
ALL = "abcdefghijklmnopqrstuvwxyz"
CONS = "bcdfghjklmnpqrstvwxyz"

if mode == "vowels":
    s = "".join(rng.choice("aeiou") if rng.random() < 0.7 else rng.choice(CONS) for _ in range(n))
elif mode == "yheavy":
    s = "".join(rng.choice("yyyyaeiou" + CONS) for _ in range(n))
elif mode == "none":
    s = "".join(rng.choice(CONS) for _ in range(n))
else:
    s = "".join(rng.choice(ALL) for _ in range(n))

qs = []
for _ in range(q):
    if mode == "wide":
        k = max(1, min(10, n // 2))
        l, r = rng.randint(1, k), rng.randint(n - k + 1, n)
        if l > r:
            l, r = r, l
    elif mode == "point":
        l = r = rng.randint(1, n)
    elif mode == "ends":
        if rng.random() < 0.5:
            l, r = 1, rng.randint(1, n)
        else:
            l, r = rng.randint(1, n), n
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    qs.append(f"{l} {r}")
print(f"{n} {q}\n{s}\n" + "\n".join(qs))
