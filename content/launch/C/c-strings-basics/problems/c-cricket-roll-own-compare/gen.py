import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]


def word(n, abc):
    return "".join(rng.choice(abc) for _ in range(n))


def flip(s):
    return "".join(c.upper() if rng.random() < 0.5 else c.lower() for c in s)


rows = [str(q)]
for _ in range(q):
    if kind == "mix":
        a, b = flip(word(rng.randint(1, 4), "ab")), flip(word(rng.randint(1, 4), "ab"))
    elif kind == "same":
        a = flip(word(rng.randint(1, 50), "abz"))
        b = flip(a)
    elif kind == "prefix":
        a = flip(word(rng.randint(1, 49), "az"))
        b = flip(a + word(rng.randint(1, 50 - len(a)), "az"))
        if rng.random() < 0.5:
            a, b = b, a
    elif kind == "last":
        s = word(49, "mn")
        a, b = flip(s + rng.choice("amz")), flip(s + rng.choice("amz"))
    else:
        abc = "abcdefghijklmnopqrstuvwxyz"
        a, b = flip(word(rng.randint(1, 50), abc)), flip(word(rng.randint(1, 50), abc))
    rows.append(f"{a} {b}")
print("\n".join(rows))
