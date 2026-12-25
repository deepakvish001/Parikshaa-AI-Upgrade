import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def echo(p, fade):
    base = [rng.choice(".-") for _ in range(p)]
    flip = {".": "-", "-": "."}
    out = [base[i % p] if (i // p) % 2 == 0 else flip[base[i % p]] for i in range(n)]
    return ["?" if rng.random() < fade else c for c in out]


if kind == "faded":
    t = ["?"] * n
elif kind == "dots":
    t = ["."] * n
elif kind == "turns":
    t = [".-"[i % 2] for i in range(n)]
elif kind == "sparse":
    t = ["?"] * n
    for _ in range(rng.randint(2, 6)):
        t[rng.randrange(n)] = rng.choice(".-")
elif kind == "ends":
    t = ["?"] * n
    t[0] = "-"
    t[-1] = rng.choice(".-")
elif kind == "echo":
    t = echo(rng.randint(1, max(1, n // 3)), rng.choice([0.2, 0.6, 0.9]))
elif kind == "broken":
    t = echo(rng.randint(1, max(1, n // 5)), 0.5)
    i = rng.randrange(n)
    t[i] = rng.choice(".-")
else:
    t = [rng.choice(".-???") for _ in range(n)]
print("".join(t))
