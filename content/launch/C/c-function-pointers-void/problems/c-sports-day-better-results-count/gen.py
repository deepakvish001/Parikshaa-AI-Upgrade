import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
lo, hi = -2147483648, 2147483647
def value():
    if kind == "same":
        return 1
    if kind == "tiny":
        return rng.randint(0, 2)
    if kind == "far":
        return rng.choice([lo, hi, 0, -2000000000, 2000000000, lo + 1, hi - 1])
    if kind == "mid":
        return rng.randint(-1000, 1000)
    return rng.randint(lo, hi)
def foul():
    return 0 if kind == "same" else value()
race = [(value(), foul()) for _ in range(n)]
jump = [value() for _ in range(m)]
print(n, m, q)
for t, f in race:
    print(t, f)
print(*jump)
for _ in range(q):
    if rng.randint(1, 2) == 1:
        t, f = rng.choice(race) if rng.randint(0, 3) else (value(), foul())
        print(1, t, f)
    else:
        print(2, rng.choice(jump) if rng.randint(0, 3) else value())
