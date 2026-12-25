import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

total = A[1]
kind = A[2]
az = "abcdefghijklmnopqrstuvwxyz"


def word(n, k):
    return "".join(rng.choice(az[:k]) for _ in range(n))


def cut(k, most):
    out, left = [], total
    while left > 0:
        n = rng.randint(1, min(most, left))
        out.append(word(n, k))
        left -= n
    return out


if kind == "random":
    tapes = cut(rng.choice([2, 3]), 5)
elif kind == "wide":
    tapes = cut(26, 1000)
elif kind == "one":
    tapes = [word(total, rng.choice([2, 3]))]
elif kind == "same":
    tapes = cut(1, 4)
elif kind == "repeat":
    w = word(rng.randint(1, 3), 3)
    tapes = [w] * max(1, total // len(w))
elif kind == "singles":
    tapes = [rng.choice("ab") for _ in range(total)]
elif kind == "rare":
    tapes = ["a"] * (total - 2) + [word(2, 26)]
elif kind == "edges":
    tapes = [word(total // 4, 4)] + ["z"] * (total // 2) + [word(total // 4, 4)]
elif kind == "big":
    tapes = cut(2, max(1, total // 3))
else:
    tapes = [az[i % 26] for i in range(total)]
print(len(tapes))
print("\n".join(tapes))
