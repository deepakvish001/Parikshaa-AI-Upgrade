import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
y = perm(n)
def cycles(lengths):
    order = perm(n)
    z = [0] * n
    at = 0
    for length in lengths:
        block = order[at:at + length]
        at += length
        for j in range(length):
            z[block[j] - 1] = y[block[(j + 1) % length] - 1]
    return z
def chop(pick):
    out, left = [], n
    while left > 0:
        c = min(left, pick())
        out.append(c)
        left -= c
    return out
if kind == "same":
    z = y[:]
elif kind == "one":
    z = cycles([n])
elif kind == "two":
    z = cycles(chop(lambda: 2))
elif kind == "three":
    z = cycles(chop(lambda: 3))
elif kind == "mix":
    z = cycles(chop(lambda: rng.choice([1, 2, 2, 3, 4, 5])))
elif kind == "half":
    z = cycles([1] * (n // 2) + ([n - n // 2] if n - n // 2 else []))
elif kind == "few":
    z = cycles(chop(lambda: rng.randint(1, max(1, n // 2))))
else:
    z = perm(n)
print(n)
print(*y)
print(*z)
