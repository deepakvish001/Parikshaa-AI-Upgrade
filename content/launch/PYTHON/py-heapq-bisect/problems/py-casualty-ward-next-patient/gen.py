import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["asha", "bala", "chetan", "dev", "esha", "farid", "zoya", "om"]
top = {"flat": 1, "two": 2}.get(kind, 100)
print(q)
for i in range(q):
    w = "A" if kind == "one" else rng.choice("AB")
    p = {"calls": 0.3, "adds": 0.85}.get(kind, 0.6)
    if i < q - 1 and rng.random() < p:
        s = i % 100 + 1 if kind == "rising" else rng.randint(1, top)
        print("add", w, rng.choice(names), s)
    else:
        print("call", w)
