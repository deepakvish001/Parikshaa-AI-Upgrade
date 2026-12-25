import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = kind == "big"
print(n, q)
caps = []
for _ in range(n):
    seats = 1000 if big else rng.randint(1, 3) if kind == "tiny" else rng.randint(4, 9)
    caps.append(seats)
    price = 1000 if big else rng.randint(1, 25) if kind == "cheap" else rng.randint(5, 99) | 1
    print(seats, price)
made = 0
waiting_room = [0] * n
for _ in range(q):
    words = ["book"] * 6 + ["cancel"] * 4 + ["info", "show", "money"]
    if kind == "cancel":
        words += ["cancel"] * 5
    if kind == "queue":
        words += ["book"] * 3 + ["cancel"] * 2 + ["show"]
    w = rng.choice(words)
    s = rng.randint(1, n)
    if w == "book":
        name = rng.choice(["regular", "regular", "student", "crew"])
        if kind == "student":
            name = rng.choice(["student", "student", "regular"])
        if big:
            k = rng.randint(1, 1000) if name == "regular" else rng.randint(1, 5)
        elif kind == "tiny":
            k = rng.randint(1, 4)
        else:
            k = rng.choice([1, 1, 2, 2, 3, caps[s - 1]]) if kind == "queue" else rng.randint(1, 6)
        print(w, s, name, k)
        made += 1
    elif w in ("cancel", "info"):
        if made and rng.random() < 0.9:
            lo = 1 if rng.random() < 0.3 else max(1, made - 8)
            print(w, rng.randint(lo, min(3000, made)))
        else:
            print(w, rng.randint(1, 3000))
    elif w == "show":
        print(w, s)
    else:
        print(w)
