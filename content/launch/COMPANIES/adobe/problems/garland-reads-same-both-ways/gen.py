import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "same":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "three":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "random":
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind in ("near", "spoiled"):
    half = [rng.choice("abcd") for _ in range(n // 2)]
    out = half + [rng.choice("abcd")] * (n % 2) + half[::-1]
    i = 0
    while i < len(out):
        if rng.random() < 0.3:
            out[i] = "z" if kind == "spoiled" else rng.choice("abcd")
        i += 2 + rng.randrange(3)
    s = "".join(out)
elif kind == "tail":
    s = "a" * (n - 3) + "bcd"
elif kind == "head":
    s = "bc" + "a" * (n - 2)
elif kind == "core":
    k = max(1, n // 2 - 2)
    s = "a" * k + "bcde"[: n - 2 * k] + "f" * max(0, n - 2 * k - 4) + "a" * k
else:
    s = ("abc" * n)[:n]
print(s)
