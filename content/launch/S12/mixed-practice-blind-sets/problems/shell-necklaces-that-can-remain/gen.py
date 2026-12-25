import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
abc = "abcdefghijklmnopqrstuvwxyz"


def nested(length, letters):
    out, open_ones = [], []
    while len(out) < length:
        if open_ones and (rng.random() < 0.5 or len(open_ones) >= length - len(out)):
            out.append(open_ones.pop())
        else:
            c = rng.choice(letters)
            open_ones.append(c)
            out.append(c)
    return "".join(out)


if kind == "one":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "three":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "all":
    s = "".join(rng.choice(abc) for _ in range(n))
elif kind == "distinct":
    s = (abc * (n // 26 + 1))[:n]
elif kind == "nested":
    s = nested(n, "abc")
elif kind == "nestedwide":
    s = nested(n, abc)
elif kind == "abab":
    s = ("abab" * n)[:n]
elif kind == "mirror":
    half = "".join(rng.choice("abc") for _ in range(n // 2))
    s = half + half[::-1] + "a" * (n % 2)
elif kind == "pairs":
    s = "".join(rng.choice("abc") * 2 for _ in range(n))[:n]
elif kind == "deep":
    half = ("ab" * n)[: n // 2]
    s = half + half[::-1] + "c" * (n % 2)
else:
    s = nested(n // 2, "ab") + "".join(rng.choice("ab") for _ in range(n - n // 2))
print(s)
