import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
made = 0
print(q)
for i in range(q):
    r = rng.randint(1, 100)
    if made == 0 or r <= (3 if kind == "one" else 15):
        c = {"same": 10, "tiny": 1, "big": 1000000}.get(kind) or rng.randint(1, 20)
        s = rng.choice([0, c, rng.randint(0, c)])
        print("new", c, s)
        made += 1
    else:
        k = 1 if kind == "one" else rng.randint(1, made)
        if r <= (40 if kind == "copy" else 20):
            print("copy", k)
            made += 1
        elif r <= 50:
            print("read", k)
        else:
            x = rng.randint(0, 1000000) if kind == "big" else rng.randint(0, 2 if kind == "tiny" else 25)
            print("pour" if rng.random() < 0.5 else "draw", k, x)
