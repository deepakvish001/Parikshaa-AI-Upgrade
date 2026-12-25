import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    s = "7" * n
elif kind == "alt":
    s = ("12" * n)[:n]
elif kind == "side":
    k = n // 3
    s = "5" * k + "".join("0123456789"[j % 10] for j in range(n - k))
elif kind == "twin":
    k = n // 3
    s = "3" * k + "".join("0124"[rng.randrange(4)] for _ in range(n - 2 * k)) + "3" * k
elif kind == "pal":
    half = "".join(rng.choice("01") for _ in range((n + 1) // 2))
    s = half + half[: n // 2][::-1]
elif kind == "two":
    s = "".join(rng.choice("12") for _ in range(n))
elif kind == "block":
    b = rng.choice(["121", "1221", "112", "10"])
    s = (b * n)[:n]
else:
    s = "".join(rng.choice("0123456789") for _ in range(n))
print(s)
