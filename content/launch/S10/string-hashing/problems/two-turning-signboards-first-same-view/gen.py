import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def word(L, ab="ab"):
    return "".join(rng.choice(ab) for _ in range(L))


def tm(L, flip=0):
    return "".join("ab"[(bin(i).count("1") + flip) % 2] for i in range(L))


N = 200000
if kind in ("small", "shared", "coprime", "late"):
    n = rng.randint(2, max(2, A[2]))
    m = rng.randint(2, max(2, A[2]))
    if kind == "shared":
        g = rng.randint(2, 4)
        n, m = g * rng.randint(1, 5), g * rng.randint(1, 5)
    if kind == "coprime":
        m = n + 1
    a, b = word(n, "ab"), word(m, "ab")
    if kind == "late":
        a = "a" * (n - 1) + "b"
        b = "a" * (m - 1) + "b"
        a = a[1:] + a[0] if rng.random() < 0.5 else a
    w = rng.randint(1, min(n, m, 4 if kind != "late" else n))
elif kind == "far":
    n, m = N, N - 1
    a = "c" * (n - 1) + "b"
    b = "d" * A[2] + "b" + "d" * (m - 1 - A[2])
    w = 1
elif kind == "random":
    n, m = N, rng.choice([N - 1, 150000, N, 131072])
    base = word(2000)
    a = word(n)
    b = word(m)
    w = A[2]
    cut = rng.randrange(m - 100)
    b = b[:cut] + a[5000 : 5000 + 100] + b[cut + 100 :]
elif kind == "never":
    n = m = N
    a, b, w = "ab" * (N // 2), "ba" * (N // 2), A[2]
elif kind == "parity":
    n, m = N, N - 2
    a, b, w = "ab" * (n // 2), "ba" * (m // 2), A[2]
elif kind == "coprimenever":
    n, m = N, N - 1
    a, b, w = "a" * n, "b" * m, A[2]
elif kind == "thue":
    n = m = w = A[2]
    a, b = tm(n), tm(n, 1)
print(n, m, w)
print(a)
print(b)
