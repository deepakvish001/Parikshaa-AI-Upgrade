import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
def pick(p):
    return "".join("?" if rng.random() < p else rng.choice(letters) for _ in range(n))
if kind == "marks":
    s = "?" * n
elif kind == "fixed":
    s = pick(0.0)
elif kind == "pal":
    half = pick(0.4)[: (n + 1) // 2]
    s = half + half[: n // 2][::-1]
elif kind == "left":
    s = (pick(0.0)[: n // 2] + "?" * n)[:n]
elif kind == "same":
    s = "".join(rng.choice(["a", "?"]) for _ in range(n))
elif kind == "clash":
    s = list("?" * n)
    s[0], s[-1] = letters[0], letters[-1]
    s = "".join(s)
elif kind == "many":
    s = pick(0.8)
else:
    s = pick(0.5)
print(n, k)
print(s)
