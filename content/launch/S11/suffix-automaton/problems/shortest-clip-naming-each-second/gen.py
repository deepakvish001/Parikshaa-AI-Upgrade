import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
kind = A[2]
if kind == "random":
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:rng.choice([2, 3, 26])]) for _ in range(n))
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "same":
    s = "q" * n
elif kind == "middle":
    h = (n - 1) // 2
    s = "a" * h + "b" + "a" * (n - 1 - h)
elif kind == "period":
    w = "".join(rng.choice("abc") for _ in range(rng.randint(2, 6)))
    s = (w * (n // len(w) + 1))[:n]
elif kind == "broken":
    w = "".join(rng.choice("ab") for _ in range(rng.randint(2, 5)))
    t = list((w * (n // len(w) + 1))[:n])
    for _ in range(rng.randint(1, 3)):
        t[rng.randrange(n)] = "c"
    s = "".join(t)
elif kind == "copy":
    h = "".join(rng.choice("abcd") for _ in range(n // 2))
    s = (h + "z" + h)[:n]
else:
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
print(s)
