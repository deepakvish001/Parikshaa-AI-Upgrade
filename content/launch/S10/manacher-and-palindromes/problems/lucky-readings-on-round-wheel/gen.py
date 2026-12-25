import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    s = "7" * n
elif kind == "alt":
    s = ("12" * n)[:n]
elif kind == "one":
    s = ["0"] * n
    s[rng.randrange(n)] = "1"
    s = "".join(s)
elif kind == "pal":
    half = "".join(rng.choice("01") for _ in range((n + 1) // 2))
    s = half + half[: n // 2][::-1]
    r = rng.randrange(n)
    s = s[r:] + s[:r]
elif kind == "block":
    b = rng.choice(["121", "1221", "112", "10"])
    s = (b * n)[:n]
elif kind == "two":
    s = "".join(rng.choice("12") for _ in range(n))
else:
    s = "".join(rng.choice("0123456789") for _ in range(n))
print(s)
