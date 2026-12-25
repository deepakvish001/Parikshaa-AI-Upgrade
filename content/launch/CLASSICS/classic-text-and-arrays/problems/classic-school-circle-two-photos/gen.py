import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
a = "".join(rng.choice("ab") for _ in range(n))
s = rng.randrange(n)
rot = a[s:] + a[:s]
if kind == "rot":
    b = rot
elif kind == "change":
    i = rng.randrange(n)
    b = rot[:i] + ("a" if rot[i] == "b" else "b") + rot[i + 1:]
elif kind == "short":
    b = rot[:max(1, n - 1)]
elif kind == "long":
    b = rot + rng.choice("ab")
elif kind == "shuffle":
    t = list(a)
    rng.shuffle(t)
    b = "".join(t)
elif kind == "same":
    b = a
elif kind == "period":
    a = ("abc" * n)[:n]
    s = rng.randrange(n)
    b = a[s:] + a[:s]
elif kind == "letters":
    a = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
    b = a[s:] + a[:s]
elif kind == "near":
    a = "a" * (n - 2) + "bb"
    b = "a" * (n // 2 - 1) + "b" + "a" * (n - n // 2 - 1) + "b"
elif kind == "deep":
    a = "a" * (n - 1) + "b"
    b = "a" * (n // 2) + "b" + "a" * (n - n // 2 - 1)
else:
    b = "".join(rng.choice("ab") for _ in range(n))
print(a)
print(b)
