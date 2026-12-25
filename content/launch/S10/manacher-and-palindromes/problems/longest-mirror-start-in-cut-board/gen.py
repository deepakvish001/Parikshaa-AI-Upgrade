import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "same":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "cycle":
    s = ("abc" * n)[:n]
elif kind == "even":
    s = ("abba" * n)[:n]
elif kind == "nest":
    part = "a"
    for ch in "bcdefghijklmnopqrst":
        if len(part) >= n:
            break
        part = part + ch + part
    s = (part * (n // len(part) + 1))[:n]
elif kind == "dent":
    s = "a" * (n // 2) + "b" + "a" * (n - n // 2 - 1)
else:
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
ask = A[4] if len(A) > 4 else "any"
print(s)
print(q)
for i in range(q):
    if ask == "whole":
        l, r = 1 + i % min(n, 5), n
    elif ask == "left":
        l, r = rng.randint(1, max(1, n // 10)), rng.randint(n - n // 10, n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(min(l, r), max(l, r))
