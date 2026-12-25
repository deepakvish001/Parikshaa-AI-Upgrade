import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[5]
n, q, h, e = A[1], A[2], A[3], A[4]
def word():
    return "".join(rng.choice("abcdefg") for _ in range(rng.randint(1, 6)))
def names(k):
    out = []
    while len(out) < k:
        w = word()
        if w not in out:
            out.append(w)
    return out
houses, events = names(h), names(e)
others = names(h + 3)
print(n, q)
for _ in range(n):
    p = rng.randint(-100, 100)
    if kind == "zero":
        p = rng.choice([-5, 5, 0])
    if kind == "max":
        p = 100
    if kind == "neg":
        p = rng.randint(-100, -1)
    print(rng.choice(houses), rng.choice(events), p)
for _ in range(q):
    if kind == "miss" or rng.random() < 0.3:
        print(rng.choice(others), rng.choice(events + houses))
    else:
        print(rng.choice(houses), rng.choice(events))
