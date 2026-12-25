import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m = A[2], A[3]
abc = "abcdefghijklmnopqrstuvwxyz"


def word(length, k):
    return "".join(rng.choice(abc[:k]) for _ in range(length))


if kind == "two":
    a, b = word(n, 2), word(m, 2)
elif kind == "three":
    a, b = word(n, 3), word(m, 3)
elif kind == "all":
    a, b = word(n, 26), word(m, 26)
elif kind == "same":
    a, b = "q" * n, "q" * m
elif kind == "none":
    a, b = "".join(rng.choice("abc") for _ in range(n)), "".join(rng.choice("xyz") for _ in range(m))
elif kind == "copy":
    a = word(n, 4)
    b = a
elif kind == "runs":
    def runs(length):
        s = ""
        while len(s) < length:
            s += rng.choice("abc") * rng.randint(1, 4)
        return s[:length]
    a, b = runs(n), runs(m)
else:
    a = ("ab" * n)[:n]
    b = ("ba" * m)[:m]
d = rng.choice([0, 1, 2, 3]) if n <= 30 else rng.choice([1, 2, 5, 1000])
print(d)
print(a)
print(b)
