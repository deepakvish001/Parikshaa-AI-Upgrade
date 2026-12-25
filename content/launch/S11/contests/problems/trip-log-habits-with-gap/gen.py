import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "same":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "many":
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(n))
elif kind == "period":
    p = "".join(rng.choice("ab") for _ in range(rng.randint(2, 5)))
    s = (p * n)[:n]
elif kind == "twice":
    half = "".join(rng.choice("abc") for _ in range(n // 2))
    s = (half + half + "a" * n)[:n]
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "ends":
    half = max(1, n // 3)
    block = "".join(rng.choice("abcd") for _ in range(half))
    s = (block + "z" * (n - 2 * half) + block)[:n]
    s = s + "z" * (n - len(s))
elif kind == "blocks":
    s = ""
    while len(s) < n:
        s += rng.choice(["aab", "ab", "abc", "c"])
    s = s[:n]
print(n, q)
print(s)
gaps = [rng.randint(0, n) if rng.random() < 0.5 else rng.randint(0, min(n, 3)) for _ in range(q)]
gaps[0] = 0
print(*gaps)
