import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, k, kind = A[0], A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "same":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "few":
    s = "".join(rng.choice("abcd") for _ in range(n))
elif kind == "all":
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind == "rare":
    s = "".join("z" if rng.random() < 0.08 else rng.choice("abc") for _ in range(n))
elif kind == "blocks":
    s = ""
    while len(s) < n:
        s += rng.choice("abcde") * rng.randint(1, max(2, k + 1))
    s = s[:n]
elif kind == "nested":
    s = ""
    for c in letters:
        s = s + c + s if len(s) < n // 3 else s + c + "a" * 3
    s = (s * (n // len(s) + 1))[:n]
elif kind == "ties":
    part = "a" * k + "z" + "b" * k + "y"
    s = (part * (n // len(part) + 1))[:n]
else:
    half = (n - 1) // 2
    s = "a" * half + "b" + "a" * (n - 1 - half)
print(n, k)
print(s)
