import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "tiny":
    n, m = rng.randint(1, 4), rng.randint(1, 4)
elif kind == "line":
    n, m = 1, rng.randint(1, 9)
    if rng.random() < 0.5:
        n, m = m, n
elif kind == "square":
    n = m = rng.randint(1, 5)
elif kind == "mid":
    n, m = rng.randint(3, 5), rng.randint(3, 5)
elif kind == "big":
    n, m = rng.randint(10**5, 10**6), rng.randint(10**5, 10**6)
elif kind == "max":
    n, m = 10**6 - rng.randint(0, 5), 10**6 - rng.randint(0, 5)
elif kind == "narrow":
    n, m = rng.randint(1, 30), rng.randint(9 * 10**5, 10**6)
    if rng.random() < 0.5:
        n, m = m, n
else:
    n, m = rng.randint(1000, 5000), rng.randint(1000, 5000)
print(n, m)
