import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import string
n, kind = A[1], A[2]
print(n)
for _ in range(n):
    room = rng.randint(1, 9) if kind == "short" else rng.randint(1000, 9999) if kind == "full" else rng.choice([rng.randint(1, 99), rng.randint(100, 9999)])
    size = 10 if kind == "full" else 1 if kind == "short" else rng.randint(1, 10)
    name = "".join(rng.choice(string.ascii_letters) for _ in range(size))
    if kind == "full":
        amount = rng.choice([-99999, 99999, 10000, -10000])
    elif kind == "neg":
        amount = -rng.randint(1, 500)
    elif kind == "zero":
        amount = 0
    elif kind == "short":
        amount = rng.randint(-9, 9)
    else:
        amount = rng.randint(-99999, 99999)
    print(room, name, amount)
