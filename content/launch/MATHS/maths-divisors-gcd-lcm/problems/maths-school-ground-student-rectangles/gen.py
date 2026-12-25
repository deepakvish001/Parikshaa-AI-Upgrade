import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "fix":
    print(*A[2:])
elif kind == "small":
    n = rng.randint(1, 60)
    print(n, rng.randint(1, 40), rng.randint(1, 40))
elif kind == "square":
    r = rng.randint(1, 12)
    print(r * r, rng.randint(r, 150), rng.randint(r, 150))
elif kind == "wide":
    n = rng.choice([12, 24, 36, 48, 60, 72, 100, 120])
    print(n, n, n)
elif kind == "big":
    n = rng.randint(10**11, 10**12)
    print(n, rng.randint(1, n), 10**12)
elif kind == "rich":
    n = rng.choice([963761198400, 735134400000, 10**12])
    print(n, 10**12, 10**12)
else:
    r = rng.randint(999900, 10**6)
    print(r * r, 10**12, 10**12)
