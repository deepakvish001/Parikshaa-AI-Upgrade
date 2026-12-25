import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = 8 if kind != "small" else A[2]


def valid_case(n_max, k):
    a = rng.randint(0, (n_max - 1) // (k + 1))
    s = n_max - a * (k + 1)
    return s, k


if kind == "small":
    mod = rng.choice([1, 2, 4, 12, 36, 64, 100, 97, 1000, 1000000000])
    if A[5]:
        mod = A[5]
    print(q, mod)
    for _ in range(q):
        k = rng.randint(1, A[4])
        s = rng.randint(1, 6)
        if rng.random() < 0.75:
            a = rng.randint(0, A[3])
            print(s + a * (k + 1), s, k)
        else:
            print(rng.randint(1, 30), s, k)
else:
    mod = A[2]
    print(q, mod)
    for i in range(q):
        n = 10**6 - rng.randint(0, 50)
        if kind == "onek":
            k = 1
            s = rng.randint(1, 20)
            n -= (n - s) % 2
        elif kind == "smallk":
            k = rng.randint(1, 6)
            s = rng.randint(1, 1000)
            n = s + (n - s) // (k + 1) * (k + 1)
        elif kind == "bigk":
            k = rng.randint(1000, 400000)
            s, k = valid_case(n, k)
            s = max(1, s)
        else:
            k = rng.randint(1, 3)
            s = rng.randint(400000, 900000)
            n = s + (n - s) // (k + 1) * (k + 1)
        print(n, min(s, 10**6), k)
