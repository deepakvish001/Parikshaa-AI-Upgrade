import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    s = "a" * n
elif kind == "alt":
    s = ("ab" * n)[:n]
elif kind == "word":
    w = rng.choice(["aa", "aba", "abba", "abaaba", "abcba", "aab"])
    s = (w * n)[:n]
elif kind == "long":
    half = "".join(rng.choice("ab") for _ in range(max(1, n // 8)))
    w = half + half[::-1]
    s = (w * (n // len(w) + 1))[:n]
elif kind == "nest":
    s = "a"
    ch = "b"
    while len(s) < n:
        s = s + ch + s
        ch = "c" if ch == "b" else "b"
    s = s[:n]
elif kind == "thue":
    s = "".join("ab"[bin(j).count("1") % 2] for j in range(n))
elif kind == "spike":
    s = "a" * (n // 2) + "b" + "a" * (n - n // 2 - 1)
elif kind == "pals":
    s = ""
    while len(s) < n:
        h = "".join(rng.choice("ab") for _ in range(rng.randrange(1, 4)))
        p = h + h[::-1][rng.randrange(2):]
        s += p * rng.randrange(1, 4)
    s = s[:n]
else:
    s = "".join(rng.choice("ab") for _ in range(n))
print(s)
