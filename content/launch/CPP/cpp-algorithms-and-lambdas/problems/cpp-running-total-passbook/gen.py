import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n = A[1]
m = A[2]
big = 10**9
opening = rng.randint(0, 20)
if kind == "zero":
    opening = 0
if kind in ("rich", "poor", "swing", "big"):
    opening = 10**12
def entry(i):
    if kind == "rich":
        return big
    if kind == "poor":
        return -big
    if kind == "swing":
        return big if i % 2 == 0 else -big
    if kind == "big":
        return rng.randint(-big, big)
    return rng.randint(-9, 9)
e = [entry(i) for i in range(n)]
if kind in ("rich", "poor", "swing", "big"):
    b = [rng.choice([-10**14, 10**14, rng.randint(-10**12, 10**12)]) for _ in range(m)]
else:
    b = [rng.randint(-30, 30) for _ in range(m)]
print(opening)
print(n)
print(*e)
print(m)
if m:
    print(*b)
