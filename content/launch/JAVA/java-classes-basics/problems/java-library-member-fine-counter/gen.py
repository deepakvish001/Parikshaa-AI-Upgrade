import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
def word():
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, 8)))
limit = 10 if kind == "wide" else 1 if kind == "tight" else rng.randint(1, 4)
print(word(), limit, word())
print(q)
for _ in range(q):
    m = 1 if kind == "wide" else rng.randint(1, 2)
    t = rng.choice([1, 1, 2, 3]) if kind != "wide" else rng.choice([1, 1, 1, 2])
    if t == 1:
        x = 0
    elif t == 2:
        if kind == "big":
            x = rng.randint(900, 1000)
        elif kind == "free":
            x = rng.randint(0, 4)
        else:
            x = rng.randint(0, 6)
    else:
        if kind == "big":
            x = rng.choice([10000000, 5000, 4985, 1, 100000, -100000])
        else:
            x = rng.choice([-5, 0, 1, 4, 5, 6, 10, 15, 100])
    print(t, m, x)
