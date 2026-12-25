import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kmax, kind = A[1], A[2], A[3]
big = 1000 if kind in ("big", "allbatch") else 9
print(q)
for _ in range(q):
    single = kind == "single" or (kind not in ("allbatch",) and rng.random() < 0.4)
    val = lambda: rng.randint(-big, big) if kind != "zero" else rng.choice([0, 0, 1])
    if single:
        print(1, val())
    else:
        k = kmax if kind == "allbatch" else rng.randint(1, kmax)
        print(2, val(), k, *[val() for _ in range(k)])
