import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
k = A[3]
print(k, q)
have = [0]
for i in range(q):
    if kind == "reuse":
        j = rng.randrange(min(len(have), 3))
    elif kind == "chain":
        j = len(have) - 1
    else:
        j = rng.randrange(len(have))
    if kind == "single":
        m = 1
    elif kind == "over":
        m = rng.randint(k, 6)
    elif kind == "empty":
        m = rng.choice([0, 0, 1])
    elif kind == "reuse":
        m = rng.randint(0, 2)
    else:
        m = rng.randint(0, 3)
    big = 1000 if kind != "tiny" else 2
    print(j, m, *[rng.randint(-big, big) for _ in range(m)])
    if have[j] + m < k:
        have.append(have[j] + m)
