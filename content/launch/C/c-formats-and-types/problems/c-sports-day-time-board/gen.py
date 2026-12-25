import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import string
n, cut, kind = A[1], A[2], A[3]
print(n, cut)
for _ in range(n):
    size = rng.randint(1, cut) if kind == "short" else 15 if kind == "long" else rng.randint(1, 15)
    name = "".join(rng.choice(string.ascii_letters) for _ in range(size))
    if kind == "big":
        t = rng.randint(9999000, 99999999)
    elif kind == "whole":
        t = rng.randint(0, 60) * 1000
    elif kind == "up":
        t = rng.randint(0, 99) * 1000 + rng.choice([996, 997, 998, 999, 6, 7])
    else:
        t = rng.randint(0, 200000)
    text = "%d.%03d" % (t // 1000, t % 1000)
    if kind == "whole":
        text = str(t // 1000)
    print(name, text)
