import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
for i in range(2):
    n = 12 if kind == "long" else rng.randint(1, 8)
    c = 1 if kind == "one" else 1000 if kind == "long" else rng.randint(1, 4)
    print("".join(rng.choice(letters) for _ in range(n)), c)
print(q)
for _ in range(q):
    if kind == "lend":
        t = 1 if rng.randint(1, 10) <= 9 else 2
    elif kind == "back":
        t = 2 if rng.randint(1, 10) <= 7 else 1
    else:
        t = rng.randint(1, 2)
    print(t, 1 if kind == "same" else rng.randint(1, 2))
