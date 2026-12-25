import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    n = rng.randint(1, 8)
    q = rng.randint(0, n)
elif kind == "low":
    n = rng.randint(3, 8)
    q = rng.randint(0, 2)
elif kind == "high":
    n = rng.randint(3, 8)
    q = min(n, max(0, (n + 1) // 4 + n // 2 + rng.randint(-1, 1)))
else:
    n = 100000
    odd = (n + 1) // 2
    least, most = odd // 2, odd // 2 + n // 2
    if kind == "rand":
        n = rng.randint(90000, 100000)
        odd = (n + 1) // 2
        q = rng.randint(odd // 2, odd // 2 + n // 2)
    elif kind == "least":
        q = least
    elif kind == "most":
        q = most
    elif kind == "over":
        q = most + 1
    elif kind == "under":
        q = least - 1
    elif kind == "oddmost":
        n = 99999
        q = 25000 + 49999
    elif kind == "oddleast":
        n = 99999
        q = 25000
    else:
        q = n // 2
print(n, q)
