import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def number(w):
    return str(rng.randint(1, 9)) + "".join(str(rng.randint(0, 9)) for _ in range(w - 1))


if kind == "small":
    n = rng.randint(0, 600)
elif kind == "mid":
    n = rng.randint(600, 1500)
elif kind == "tens":
    n = max(0, 10 ** rng.randint(1, 3) + rng.randint(-12, 12))
elif kind == "large":
    n = number(A[2])
elif kind == "nines":
    n = "9" * A[2]
elif kind == "power":
    n = "1" + "0" * (A[2] - 1)
else:
    n = number(1) + "9" * (A[2] - 1)
print(n)
