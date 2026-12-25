import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

d, n, kind = A[1], A[2], A[3]
if kind == "rand":
    s = "".join(rng.choice("NSEW") for _ in range(n))
elif kind == "zero":
    half = [rng.choice("NE") for _ in range(n // 2)]
    other = ["S" if c == "N" else "W" for c in half]
    s = half + other
    rng.shuffle(s)
    s = "".join(s) or "NS"
elif kind == "slow":
    far = max(1, (n - 1) // 4)
    rest = n - 2 * far
    body = ["N", "S"] * (rest // 2)
    s = "E" * far + "W" * far + "".join(body) + "E" * (rest % 2) 
    if rest % 2 == 0:
        s = "E" * far + "W" * (far - 1) + "".join(body) + "N"
elif kind == "spike":
    far = (n - 1) // 2
    s = "N" * far + "S" * far + "E" * (n - 2 * far)
elif kind == "drift":
    s = "".join(rng.choice("NNNSEEEW") for _ in range(n))
elif kind == "straight":
    s = rng.choice("NSEW") * n
elif kind == "turn":
    s = "".join(rng.choice("NW") if i < n // 2 else rng.choice("SE") for i in range(n))
    s = s[:-1] + "W"
else:
    s = ("NESW" * n)[:n - 1] + "W"
print(d)
print(s or "N")
