import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
body = "abcXYZ019_-#."
def pad(m):
    return "".join(rng.choice("#.") for _ in range(m))
if kind == "allpad":
    s = pad(n)
elif kind == "nopad":
    s = "".join(rng.choice("ab_1") for _ in range(n))
elif kind == "mix":
    a = rng.randint(0, n // 2)
    b = rng.randint(0, n - a - 1)
    s = pad(a) + "".join(rng.choice(body) for _ in range(n - a - b)) + pad(b)
elif kind == "under":
    s = "_" * n
else:
    s = "".join(rng.choice("a#._") for _ in range(n))
print(s)
