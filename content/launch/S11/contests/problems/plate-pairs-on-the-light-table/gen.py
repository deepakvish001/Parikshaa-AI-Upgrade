import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
a = "abcdefghijklmnopqrstuvwxyz"


def no_pairs(m, letters):
    out = []
    for _ in range(m):
        out.append(rng.choice([c for c in letters if not out or c != out[-1]]))
    return "".join(out)


def nest(m, letters):
    h = no_pairs(m // 2, letters)
    return h + h[::-1]


if kind == "rand2":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "rand3":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "nest":
    s = nest(n, "abc") + ("a" if n % 2 else "")
elif kind == "nesttail":
    s = nest(n - 3, a) + no_pairs(3, "ab")
elif kind == "blocks":
    s = ""
    while len(s) < n:
        s += nest(2 * rng.randint(1, max(1, n // 6)), "abc") + rng.choice(["", "", "x", "y"])
    s = s[:n]
elif kind == "same":
    s = "a" * n
elif kind == "clean":
    s = no_pairs(n, "abc")
else:
    s = ("abba" * n)[:n]
print(s)
