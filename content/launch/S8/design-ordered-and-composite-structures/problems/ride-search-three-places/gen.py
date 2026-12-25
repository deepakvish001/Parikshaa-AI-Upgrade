"""Args: seed mode [...].

large q letters longest places : random rides and questions.
anti  : many places under one letter (slow for a scan of all places).
ties  : places ridden in turn, so equal ride counts are common and recency decides.
climb : a place outside the best three gets rides until it gets back in.
nest  : names that are beginnings of each other, asked with full names.
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import itertools
mode = A[1]
if mode == "ties":
    q = 40000
    print(q)
    names = ["go" + a + b for a in "zyxw" for b in "dcba"]
    for i in range(q):
        if i % 2:
            print("S", rng.choice(("g", "go", "goz", "goy", "gox", "gow")))
        else:
            print("R", rng.choice(names) if rng.random() < 0.3 else names[i // 2 % len(names)])
elif mode == "climb":
    q = 40000
    lines, group = [], 0
    while len(lines) < q:
        x, m = "", group
        for _ in range(3):
            x += chr(97 + m % 26)
            m //= 26
        group += 1
        names = [x + e for e in "dcbaef"]
        rng.shuffle(names)
        for n, w in enumerate(names):
            lines += ["R " + w] * (8 - n)
        lines.append("S " + x)
        for _ in range(rng.randint(3, 9)):
            lines += ["R " + names[-1], "S " + x]
    print(q)
    print("\n".join(lines[:q]))
elif mode == "nest":
    q = 40000
    print(q)
    names = [c * n for c in "ab" for n in range(1, 13)]
    for i in range(q):
        w = rng.choice(names)
        print("R" if rng.random() < 0.55 else "S", w)
elif mode == "anti":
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
