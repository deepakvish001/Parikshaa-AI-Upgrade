import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, fmax, kmax, kind = A[1], A[2], A[3], A[4]
print(t)
def show(c):
    return "%d.%02d" % divmod(c, 100)
for _ in range(t):
    if kind in ("full", "big"):
        f, k = fmax, kmax
    else:
        f, k = rng.randint(1, fmax), rng.randint(1, kmax)
    print(f, k)
    written = []
    for i in range(f):
        if kind == "tenths":
            row = [rng.choice([10, 20, 30, 70]) for _ in range(k)]
        elif kind == "big":
            row = [rng.randint(40000, 50000) for _ in range(k)]
        else:
            row = [rng.randint(0, 50000) for _ in range(k)]
        print(*map(show, row))
        s = sum(row)
        off = rng.choice([0, 0, 1, -1]) if kind == "big" else rng.choice([0, 0, 0, 1, -1, 10, -100])
        written.append(max(0, s + off))
    print(*map(show, written))
