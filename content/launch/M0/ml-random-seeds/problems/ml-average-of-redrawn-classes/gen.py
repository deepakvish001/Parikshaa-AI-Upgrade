import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, times, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind in ("full", "square") else rng.randint(1, n)
    b = times if kind == "full" else (a if kind == "square" else rng.randint(1, times))
    if kind == "even":
        b += b % 2
    if kind == "two":
        marks = [rng.choice([0, 100]) for _ in range(a)]
    elif kind == "odd-one":
        marks = [rng.randint(60, 65) for _ in range(a)]
        marks[rng.randrange(a)] = 0
    else:
        marks = [rng.randint(0, 100) for _ in range(a)]
    out += ["%d %d %d" % (a, b, rng.randint(0, 1000000000)), " ".join(map(str, marks))]
print("\n".join(out))
