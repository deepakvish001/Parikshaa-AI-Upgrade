import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import itertools
mode = A[1]
if mode == "anti":
    q = 40000
    print(q)
    for i in range(q // 2):
        w, x = "", i
        for _ in range(5):
            w += chr(97 + x % 26)
            x //= 26
        print("R", "a" + w)
    for i in range(q // 2):
        print("S", rng.choice(("a", "a", "b")))
else:
    q, letters, longest, places = A[2], A[3], A[4], A[5]
    print(q)
    alphabet = "abcdefghijklmnopqrstuvwxyz"[:letters]
    names = ["".join(rng.choice(alphabet) for _ in range(rng.randint(1, longest))) for _ in range(places)]
    for i in range(q):
        if rng.random() < 0.55:
            print("R", rng.choice(names))
        else:
            w = rng.choice(names)
            print("S", w[:rng.randint(1, len(w))] if rng.random() < 0.85 else rng.choice(alphabet) * 2)
