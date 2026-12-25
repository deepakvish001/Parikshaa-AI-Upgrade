import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = n // 4
if kind == "random":
    s = [rng.choice("BPSF") for _ in range(n)]
elif kind == "two":
    a, b = rng.sample("BPSF", 2)
    s = [rng.choice((a, b)) for _ in range(n)]
elif kind == "same":
    s = [rng.choice("BPSF")] * n
elif kind == "fair":
    s = list("BPSF" * q)
    rng.shuffle(s)
elif kind == "blocks":
    order = rng.sample("BPSF", 4)
    s = list("".join(c * q for c in order))
    for _ in range(max(1, n // 10)):
        s[rng.randrange(n)] = order[0]
elif kind == "ends":
    a, b = rng.sample("BPSF", 2)
    s = [a] * (n // 2) + [b] * (n - n // 2)
elif kind == "spread":
    a, b = rng.sample("BPSF", 2)
    s = [a, b] * (n // 2)
elif kind == "near":
    s = list("BPSF" * q)
    rng.shuffle(s)
    s[rng.randrange(n)] = rng.choice("BPSF")
    s[rng.randrange(n)] = rng.choice("BPSF")
else:
    a, b = rng.sample("BPSF", 2)
    k = 3 * n // 5
    s = [a] * k + [rng.choice("BPSF") for _ in range(n - k - q)] + [b] * q
print("".join(s))
