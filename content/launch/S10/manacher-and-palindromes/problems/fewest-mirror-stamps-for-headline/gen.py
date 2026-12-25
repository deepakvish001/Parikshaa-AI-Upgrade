import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, w = A[1], A[2], A[3]
if kind == "same":
    s = "a" * n
elif kind == "alt":
    s = ("ab" * n)[:n]
elif kind == "distinct":
    s = ("abc" * n)[:n]
elif kind == "block":
    b = rng.choice(["abcbc", "abaab", "aabab", "abbab", "xyxyz"])
    s = (b * n)[:n]
elif kind == "pals":
    s = ""
    while len(s) < n:
        h = "".join(rng.choice("abc") for _ in range(rng.randrange(1, 6)))
        s = s[: len(s) - rng.randrange(0, 2)] + h + h[::-1][rng.randrange(2):]
    s = s[:n]
elif kind == "spike":
    s = "a" * (n // 2) + "b" + "a" * (n - n // 2 - 1)
else:
    s = "".join(rng.choice("ab") for _ in range(n))
if w == "full":
    k = n
elif w == "any":
    k = rng.randint(1, n)
elif w == "half":
    k = max(1, n // 2)
else:
    k = min(n, int(w))
print(s)
print(k)
