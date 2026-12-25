import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]


def fold(k, letters, runs):
    left, right = [], []
    size = 0
    while size < k:
        c = rng.choice([x for x in letters if not left or x != left[-1][0]])
        a = rng.randint(1, runs)
        b = rng.randint(1, runs)
        left.append(c * a)
        right.append(c * b)
        size += a + b
    return "".join(left), "".join(reversed(right))


if kind == "rand":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "three":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "same":
    s = "a" * n
elif kind == "fold":
    l, r = fold(n, "abc", 3)
    s = (l + rng.choice(["", "a", "z", "zy", "zz"]) + r)[:100000]
elif kind == "long":
    l, r = fold(n, "ab", max(n // 4, 1))
    s = (l + r)[:100000]
elif kind == "peel":
    h = ("ab" * n)[:n // 2]
    s = h + h[::-1]
elif kind == "peelmid":
    h = ("abc" * n)[:(n - 2) // 2]
    s = h + "xy" + h[::-1]
elif kind == "core":
    s = "a" * (n // 3) + "b" + "a" * (n - n // 3 - 1)
else:
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
print(s)
