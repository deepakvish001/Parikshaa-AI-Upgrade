import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    s = "a" * n
elif kind == "alt":
    s = ("ab" * n)[:n]
elif kind == "few":
    s = ["a"] * n
    for _ in range(1 + n // 20000 if n > 100 else 2):
        s[rng.randrange(n)] = "b"
    s = "".join(s)
elif kind == "mid":
    s = "a" * (n // 2) + "b" + "a" * (n - n // 2 - 1)
elif kind == "pal":
    half = "".join(rng.choice("abc") for _ in range((n + 1) // 2))
    s = list(half + half[: n // 2][::-1])
    if n > 1:
        s[rng.randrange(n)] = "z"
    s = "".join(s)
elif kind == "block":
    b = rng.choice(["abba", "abcba", "aab", "abaaba"])
    s = (b * n)[:n]
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
else:
    s = "".join(rng.choice("abcdefghij") for _ in range(n))
print(s)
