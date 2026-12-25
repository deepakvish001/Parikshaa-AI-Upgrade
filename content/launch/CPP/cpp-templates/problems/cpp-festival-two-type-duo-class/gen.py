import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]


def num():
    lim = 10**6 if kind == "big" else 9
    return str(rng.randint(-lim, lim))


def word():
    return "".join(rng.choice("abcde") for _ in range(rng.randint(1, 8 if kind == "big" else 3)))


types = {1: (word, num), 2: (num, num), 3: (word, word)}
for c in (1, 2, 3):
    print(types[c][0](), types[c][1]())
print(q)
for _ in range(q):
    c = {"one": 1, "two": 2, "three": 3}.get(kind, rng.randint(1, 3))
    op = rng.choice([3, 4]) if kind == "copies" else rng.randint(1, 4)
    print(c, op, types[c][1]() if op == 2 else types[c][0]())
