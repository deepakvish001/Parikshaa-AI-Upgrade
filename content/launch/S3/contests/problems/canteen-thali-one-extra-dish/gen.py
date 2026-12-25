import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
letters = "ABCDEF"


def one(dot):
    return "".join("." if rng.random() < dot else rng.choice(letters) for _ in range(k))


if kind == "random":
    slips = [one(0.4) for _ in range(n)]
elif kind == "two":
    slips = ["".join(rng.choice(".A") for _ in range(k)) for _ in range(n)]
elif kind == "swap":
    slips = ["".join(rng.choice("ABC") for _ in range(k)) for _ in range(n)]
    slips[0] = "." * k
elif kind == "same":
    text = one(0.3)
    slips = [text] * n
elif kind == "halves":
    pos = rng.randrange(k)
    big = [rng.choice(letters) for _ in range(k)]
    small = big[:]
    small[pos] = "."
    slips = ["".join(big)] * (n - n // 2) + ["".join(small)] * (n // 2)
    rng.shuffle(slips)
elif kind == "none":
    slips = ["".join(rng.choice(letters) for _ in range(k)) for _ in range(n)]
else:
    pool = [one(0.5) for _ in range(rng.randint(2, 8))]
    slips = [rng.choice(pool) for _ in range(n)]
print(n, k)
print("\n".join(slips))
