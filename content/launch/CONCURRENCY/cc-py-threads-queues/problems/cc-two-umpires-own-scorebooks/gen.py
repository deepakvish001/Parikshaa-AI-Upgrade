import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

s, q, kind = A[1], A[2], A[3]
print(s, q)
w = {"mix": (8, 2, 1, 2, 1), "adds": (20, 1, 0, 2, 0), "change": (8, 1, 1, 2, 5), "undo": (6, 7, 1, 1, 1), "clear": (8, 1, 4, 2, 1), "onebook": (8, 2, 1, 2, 1)}[kind]
pool = "a" * w[0] + "u" * w[1] + "c" * w[2] + "s" * w[3] + "n" * w[4]
for _ in range(q):
    op = rng.choice(pool)
    seat = rng.randint(1, s)
    if op == "n":
        print(op, seat)
        continue
    book = 1 if kind == "onebook" else rng.randint(1, 2)
    if op == "a":
        print(op, seat, book, rng.randint(0, 6))
    else:
        print(op, seat, book)
