import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, c, n, kind = A[1], A[2], A[3], A[4]
chutes = [[] for _ in range(q)]
for j in range(n):
    if kind == "one":
        at = q - 1
    elif kind == "single":
        at = j % q
    else:
        at = rng.randrange(q)
    if kind == "same":
        chutes[at].append(5)
    elif kind == "big":
        chutes[at].append(rng.randint(10**8, 10**9))
    elif kind == "rising":
        chutes[at].append(j + 1)
    else:
        chutes[at].append(rng.randint(1, 4))
print(q, c)
for line in chutes:
    print(len(line), *line)
