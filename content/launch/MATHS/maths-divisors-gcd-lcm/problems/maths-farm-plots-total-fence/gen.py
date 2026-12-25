import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "fix":
    print(A[2])
elif kind == "small":
    print(rng.randint(1, 200))
elif kind == "square":
    print(rng.randint(1, 40) ** 2)
elif kind == "rich":
    print(rng.choice([12, 24, 36, 48, 60, 120, 180, 240, 360, 720]))
elif kind == "big":
    print(rng.randint(3 * 10**11, 10**12))
elif kind == "sq":
    print(rng.randint(999000, 10**6) ** 2)
else:
    print(rng.choice([963761198400, 735134400000, 999999999989]))
