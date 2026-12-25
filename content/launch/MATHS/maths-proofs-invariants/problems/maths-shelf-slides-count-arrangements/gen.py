import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "full":
    s = "1" * n
elif kind == "empty":
    s = "0" * n
elif kind == "onezero":
    p = rng.randrange(n)
    s = "1" * p + "0" + "1" * (n - p - 1)
elif kind == "front":
    p = n // 2
    s = "1" * p + "0" * (n - p)
elif kind == "back":
    p = n // 2
    s = "0" * (n - p) + "1" * p
elif kind == "alternate":
    s = ("10" * n)[:n]
elif kind == "packs":
    parts = []
    size = 0
    while size < n:
        parts.append("1" * k + "0" * rng.randint(1, 2))
        size += len(parts[-1])
    s = "".join(parts)[:n]
elif kind == "short":
    parts = []
    size = 0
    while size < n:
        parts.append("1" * max(0, k - 1) + "0")
        size += len(parts[-1])
    s = "".join(parts)[:n]
elif kind == "dense":
    s = "".join("0" if rng.randrange(8) == 0 else "1" for _ in range(n))
else:
    s = "".join(rng.choice("01") for _ in range(n))
print(n, k)
print(s)
