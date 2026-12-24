import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, hi = A[1], A[2]
letters = "ab" if kind == "small" else "abc"
if kind == "same":
    print("a" * hi)
    print("a" * (hi // 2))
else:
    n = hi if kind == "big" else rng.randint(1, hi)
    m = hi if kind == "big" else rng.randint(1, hi)
    print("".join(rng.choice(letters) for _ in range(n)))
    print("".join(rng.choice(letters) for _ in range(m)))
