import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
letters = "RGBY"
if kind == "random":
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind == "two":
    s = "".join(rng.choice("RB") for _ in range(n))
elif kind == "same":
    s = rng.choice(letters) * n
elif kind == "period":
    p = rng.randint(2, max(2, min(7, n)))
    block = "".join(rng.choice(letters) for _ in range(p))
    s = (block * (n // p + 1))[:n]
elif kind == "twice":
    half = "".join(rng.choice(letters) for _ in range((n + 1) // 2))
    s = (half + half)[:n]
elif kind == "tail":
    s = "".join(rng.choice(letters) for _ in range(n - k)) + ""
    s = s + s[:k] if n >= 2 * k else "".join(rng.choice(letters) for _ in range(n))
else:
    s = "".join(rng.choice("RG") if i % 50 else "B" for i in range(n))
print(n, k)
print(s)
