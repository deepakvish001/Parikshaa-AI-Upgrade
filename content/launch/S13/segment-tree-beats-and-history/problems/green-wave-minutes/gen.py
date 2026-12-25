import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, T, kind = A[1], A[2], A[3], A[4]
print(n, q)
if kind == "wheel":
    print("".join("RGY"[(i + A[0]) % 3] for i in range(n)))
elif kind == "same":
    print(rng.choice("RGY") * n)
elif kind == "stripes":
    print("".join("GR"[(i // (1 + A[0] % 3)) % 2] for i in range(n)))
else:
    print("".join(rng.choice("RGY") for _ in range(n)))
clock = sorted(rng.randint(0, T) for _ in range(q))
for i, t in enumerate(clock):
    a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind == "short":
        b = min(n, a + rng.randint(0, 2))
    elif kind == "ends":
        a, b = rng.choice([(1, b), (a, n), (1, n)])
    elif kind in ("wheel", "wide") or rng.random() < 0.1:
        a, b = rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n)
    if i == q - 1 or rng.random() < 0.35:
        print(2, t, a, b)
    else:
        print(1, t, a, b, rng.randint(1, 2))
