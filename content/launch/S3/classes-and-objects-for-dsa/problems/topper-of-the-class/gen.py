# Args: seed n mode maxlen. Prints one test.
# Modes: random (marks 0..100), zero (every mark is 0), tie (marks 95..100, many ties at the top),
# topfirst (the first student has 100, many others too), lastonly (only the last student has the top mark).
# maxlen: longest name (1..10); names are 1..maxlen random lowercase letters.
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
maxlen = int(args[3]) if len(args) > 3 else 6
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"


def name():
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, maxlen)))


marks = []
for i in range(n):
    if mode == "zero":
        marks.append(0)
    elif mode == "tie":
        marks.append(rng.randint(95, 100))
    elif mode == "topfirst":
        marks.append(100 if i == 0 or rng.random() < 0.3 else rng.randint(0, 99))
    elif mode == "lastonly":
        marks.append(100 if i == n - 1 else rng.randint(0, 99))
    else:
        marks.append(rng.randint(0, 100))
print(n)
print("\n".join(f"{name()} {m}" for m in marks))
