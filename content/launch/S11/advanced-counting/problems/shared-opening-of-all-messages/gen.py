import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def split(n, m):
    cuts = sorted(rng.sample(range(1, n), m - 1))
    ends = [0] + cuts + [n]
    return [ends[i + 1] - ends[i] for i in range(m)]


if kind == "small":
    n = rng.randint(1, 8)
    c = split(n, rng.randint(1, n))
elif kind == "two":
    n = rng.randint(2, 8)
    c = split(n, 2)
elif kind == "big":
    n = 3000
    c = split(n, rng.randint(2, int(A[2])))
elif kind == "ones":
    c = [1] * int(A[2])
elif kind == "one":
    c = [int(A[2])]
elif kind == "heavy":
    c = [int(A[2])] + [1] * (3000 - int(A[2]))
else:
    c = [3000 // int(A[2])] * int(A[2])
print(len(c))
print(*c)
