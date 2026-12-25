import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    k = 8 if kind in ("alljam", "quiet", "one") else rng.randint(0, 8)
    t = rng.randint(0, 1)
    jams = [1 if rng.random() < 0.4 else 0 for _ in range(k)]
    if kind == "alljam":
        jams, t = [1] * k, 1
    if kind == "quiet":
        jams, t = [0] * k, 0
    if kind == "one":
        jams = [0] * k
        jams[rng.randrange(k)] = 1
    if kind == "notrain":
        t = 0
    if kind == "train":
        t = 1
    print(k, t, *jams)
