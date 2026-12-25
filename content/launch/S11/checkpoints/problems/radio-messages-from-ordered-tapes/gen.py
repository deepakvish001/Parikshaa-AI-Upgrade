import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, total, alpha, kind = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]


def word(n, use=letters):
    return "".join(rng.choice(use) for _ in range(n))


def split(total, k):
    cuts = sorted(rng.sample(range(1, total), k - 1)) if k > 1 else []
    return [b - a for a, b in zip([0] + cuts, cuts + [total])]


if kind == "random":
    tapes = [word(n) for n in split(total, k)]
elif kind == "same":
    one = word(total // k)
    tapes = [one] * k
elif kind == "ones":
    tapes = [rng.choice(letters) for _ in range(k)]
elif kind == "aaaa":
    tapes = ["a" * n for n in split(total, k)]
elif kind == "disjoint":
    tapes = [word(n, letters[i % alpha]) for i, n in enumerate(split(total, k))]
elif kind == "bigfirst":
    tapes = [word(total - (k - 1))] + [rng.choice(letters) for _ in range(k - 1)]
elif kind == "biglast":
    tapes = [rng.choice(letters) for _ in range(k - 1)] + [word(total - (k - 1))]
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < total:
        a, b = b, b + a
    tapes = [b[:n] for n in split(total, k)]
elif kind == "pairs":
    tapes = [("ab" if i % 2 == 0 else "cd") * (total // k // 2) for i in range(k)]
print(len(tapes))
print("\n".join(tapes))
