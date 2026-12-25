import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, kind = A[1], A[2]


def number():
    if kind == "big":
        return rng.randint(40, 50)
    if kind == "zeroone":
        return rng.randint(0, 1)
    if kind == "same":
        return 2
    return rng.randint(0, 50)


if kind == "same":
    signs = [rng.choice("+-*")] * k
elif kind == "big":
    signs = [rng.choice("*****+") for _ in range(k)]
elif kind == "minus":
    signs = ["-"] * k
elif kind == "times":
    signs = ["*"] * k
else:
    signs = [rng.choice("+-*") for _ in range(k)]
out = str(number())
for s in signs:
    out += s + str(number())
print(out)
