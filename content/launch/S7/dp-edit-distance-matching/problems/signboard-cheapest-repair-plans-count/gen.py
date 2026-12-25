import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind hi. Extra kinds aimed at near-miss solutions: disjoint, equal, rotate, narrow, runs, ties.
kind, hi = A[1], A[2]

if kind in ("disjoint", "equal", "rotate", "narrow", "runs", "ties"):
    a = "".join(rng.choice("abc") for _ in range(hi))
    if kind == "disjoint":
        a, b = "a" * hi, "b" * (hi // 2)
    elif kind == "equal":
        b = a
    elif kind == "rotate":
        b = a[1:] + a[0]
    elif kind == "narrow":
        a, b = "a" * hi, "a"
    elif kind == "runs":
        a, b = "aabb" * (hi // 4), "ab" * (hi // 4)
    else:
        a, b = "a" * (hi // 2), "a" * hi
    print(a)
    print(b)
    sys.exit()

letters = "ab" if kind == "small" else "abc"
if kind == "same":
    print("a" * hi)
    print("a" * (hi // 2))
else:
    n = hi if kind == "big" else rng.randint(1, hi)
    m = hi if kind == "big" else rng.randint(1, hi)
    print("".join(rng.choice(letters) for _ in range(n)))
    print("".join(rng.choice(letters) for _ in range(m)))
