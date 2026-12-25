import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "tiny":
    a, b = 1, rng.randint(1, 2)
elif kind == "big":
    a, b = 20, 20
else:
    a, b = rng.randint(2, 5), rng.randint(2, 5)
letters = "abcdefghijklmnopqrstuvwxyz"
pool = ["".join(rng.choice(letters) for _ in range(rng.randint(1, 8))) for _ in range(30 if kind == "big" else 6)]
print(a, b, q)
for _ in range(q):
    w = 1 if kind == "one" else rng.randint(1, 2)
    t = rng.choice([1, 1, 1, 2, 2, 3])
    if t == 3:
        print(t, w)
    else:
        print(t, w, rng.choice(pool))
