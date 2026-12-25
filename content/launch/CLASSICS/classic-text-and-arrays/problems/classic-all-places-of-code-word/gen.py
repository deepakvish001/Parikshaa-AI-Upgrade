import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
def rand(k, a):
    return "".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:a]) for _ in range(k))
if kind == "random":
    t, w = rand(n, 2), rand(m, 2)
elif kind == "cut":
    t = rand(n, 3)
    s = rng.randrange(max(1, n - m + 1))
    w = t[s:s + m]
elif kind == "same":
    t, w = "a" * n, "a" * m
elif kind == "period":
    u = rand(rng.randint(2, 4), 2)
    t = (u * (n // len(u) + 1))[:n]
    w = (u * (m // len(u) + 1))[:m]
elif kind == "tail":
    t, w = "a" * n, "a" * (m - 1) + "b"
elif kind == "head":
    t, w = "a" * n, "b" + "a" * (m - 1)
elif kind == "longer":
    t, w = rand(n, 2), rand(m, 2)
else:
    t = ("a" * (m - 1) + "b") * (n // m + 1)
    t = t[:n]
    w = "a" * (m - 1) + "b"
print(t)
print(w)
