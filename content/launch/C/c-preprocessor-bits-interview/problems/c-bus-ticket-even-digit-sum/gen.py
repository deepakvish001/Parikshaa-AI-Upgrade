import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
def one():
    if kind == "small":
        return rng.randint(0, 99)
    if kind == "odd":
        return int("".join(rng.choice("13579") for _ in range(rng.randint(1, 9))))
    if kind == "even":
        return int(rng.choice("1") + "".join(rng.choice("02468") for _ in range(9)))
    if kind == "single":
        return rng.randint(0, 9)
    if kind == "same":
        return 4821
    if kind == "max":
        return rng.choice([2000000000, 1999999998, 1888888888])
    return rng.randint(0, 2000000000)
print(*[one() for _ in range(q)])
