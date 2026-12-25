# Args: seed, length of a, length of b, letters, optional mode (blocks, rare, alternate, same, ends)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k = A[1], A[2], A[3]
abc = "ABCDE"[:k]
mode = A[4] if len(A) > 4 else "any"


def make(size):
    if mode == "blocks":
        s = ""
        while len(s) < size:
            s += rng.choice(abc) * rng.randint(5, 40)
        return s[:size]
    if mode == "rare":
        return "".join("A" if rng.random() < 0.85 else rng.choice(abc) for _ in range(size))
    return "".join(rng.choice(abc) for _ in range(size))


if mode == "alternate":
    a = ("AB" * n)[:n]
    b = ("BA" * m)[:m]
elif mode == "same":
    a = make(n)
    b = a
elif mode == "ends":
    a = "A" * (n // 2) + ("BC" * n)[: n - n // 2]
    b = ("BC" * m)[: m - m // 2] + "A" * (m // 2)
else:
    a = make(n)
    b = make(m)
print(a)
print(b)
