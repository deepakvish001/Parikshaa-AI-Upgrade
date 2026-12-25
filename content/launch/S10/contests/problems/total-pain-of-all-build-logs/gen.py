import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n, k = rng.randint(1, 40), rng.randint(0, 8)
elif kind == "tight":
    k = rng.randint(1, 8)
    n = max(1, k + rng.randint(-1, 2))
elif kind == "long":
    n, k = rng.randint(50, 120), rng.randint(1, 8)
elif kind == "huge":
    n, k = rng.randint(10**17, 10**18), rng.randint(1, 8)
elif kind == "full":
    n, k = 10**18 - rng.randint(0, 3), 8
elif kind == "mod":
    n, k = (10**9 + 7) * rng.randint(1, 10**8) + rng.randint(0, 2), rng.randint(2, 8)
elif kind == "none":
    n, k = 10**18 - rng.randint(0, 9), 0
elif kind == "bits":
    n, k = 2 ** rng.randint(31, 59) + rng.randint(0, 5), rng.randint(1, 8)
else:
    n, k = rng.randint(10**9, 2 * 10**9), rng.randint(1, 8)
print(n, k)
