import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind n m. Extra kinds aimed at near-miss solutions: zero, blocks, double, equal, longer.
kind, n, m = A[1], A[2], A[3]

if kind in ("zero", "blocks", "double", "equal", "longer"):
    if kind == "zero":
        s = "".join(rng.choice("abc") for _ in range(n))
        t = "".join(s[i] for i in sorted(rng.sample(range(n), m - 1))) + "z"
    elif kind == "blocks":
        s = "".join(c * (n // 20) for c in "abcdefghijklmnopqrst")
        t = "".join(c * (m // 20) for c in "abcdefghijklmnopqrst")
    elif kind == "double":
        s = "ab" * (n // 2)
        t = "ab" * (m // 2)
    elif kind == "equal":
        s = t = "".join(rng.choice("ab") for _ in range(m))
    else:
        s = "a" * n
        t = "a" * m
    print(s)
    print(t)
    sys.exit()

if kind == "same":
    print("a" * n)
    print("a" * m)
elif kind == "small":
    print("".join(rng.choice("ab") for _ in range(rng.randint(1, n))))
    print("".join(rng.choice("ab") for _ in range(rng.randint(1, m))))
else:
    print("".join(rng.choice("abc") for _ in range(n)))
    print("".join(rng.choice("abc") for _ in range(m)))
