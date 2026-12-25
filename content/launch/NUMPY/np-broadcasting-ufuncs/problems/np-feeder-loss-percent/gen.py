import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, fmax, mmax, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    if kind == "full":
        f, m = fmax, mmax
    else:
        f, m = rng.randint(1, fmax), rng.randint(1, mmax)
    print(f, m)
    sent = []
    for i in range(f):
        if kind == "shut":
            row = [0 if rng.random() < 0.7 else rng.randint(1, 1000) for _ in range(m)]
        elif kind == "uneven":
            row = [rng.choice([0, 4, 8, 1000000]) for _ in range(m)]
        elif kind == "small":
            row = [rng.randint(0, 4) for _ in range(m)]
        else:
            row = [rng.randint(0, 1000000) for _ in range(m)]
        sent.append(row)
        print(*row)
    for row in sent:
        print(*[rng.choice([0, s, rng.randint(0, s)]) for s in row])
