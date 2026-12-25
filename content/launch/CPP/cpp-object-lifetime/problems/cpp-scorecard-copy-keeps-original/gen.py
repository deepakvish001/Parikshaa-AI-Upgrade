import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = kind == "big"
size = [50 if big else rng.randint(1, 3) for _ in range(n)]
print(n, q)
for k in size:
    print(k, *[100000 if big else rng.randint(0, 6) for _ in range(k)])
alive = [True] * n
for _ in range(q):
    c = rng.choice(["try", "dup", "edit", "bin"])
    if kind == "copies" or big:
        c = rng.choice(["try", "dup", "dup", "edit"])
    if kind == "bins":
        c = rng.choice(["dup", "bin", "edit"])
    live = [j for j in range(len(size)) if alive[j]]
    i = rng.choice(live) if live and rng.random() < 0.85 else rng.randrange(len(size))
    if kind == "chain":
        i = len(size) - 1
    p = rng.randint(1, size[i])
    x = 100000 if big else rng.randint(0, 9)
    if c in ("try", "edit"):
        print(c, i + 1, p, x)
    else:
        print(c, i + 1)
    if alive[i] and c == "dup":
        size.append(size[i])
        alive.append(True)
    if c == "bin":
        alive[i] = False
