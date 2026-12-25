import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]


def lead(s):
    return s if s[0] != "0" else rng.choice("123456789") + s[1:]


if kind == "random":
    s = "".join(rng.choice("0123456789") for _ in range(n))
elif kind == "few":
    s = "".join(rng.choice("129") for _ in range(n))
elif kind == "same":
    s = rng.choice("123456789") * n
elif kind == "sorted":
    s = "".join(sorted((rng.choice("0123456789") for _ in range(n)), reverse=True))
elif kind == "rising":
    s = "".join(sorted(rng.choice("123456789") for _ in range(n)))
elif kind == "late":
    s = "".join(sorted((rng.choice("23456789") for _ in range(n - 2)), reverse=True)) + "12"
elif kind == "nines":
    s = "9" * (n - 3) + "181"
else:
    s = "9" * (n // 2) + "".join(rng.choice("012345") for _ in range(n - n // 2 - 2)) + "77"
print(lead(s))
