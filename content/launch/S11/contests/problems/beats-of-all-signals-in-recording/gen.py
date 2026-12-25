import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
s = ""
if kind == "ab":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "abc":
    s = "".join(rng.choice("abc") for _ in range(n))
elif kind == "all":
    s = "".join(rng.choice(letters) for _ in range(n))
elif kind == "same":
    s = "a" * n
elif kind == "period":
    p = "".join(rng.choice("abc") for _ in range(rng.randint(2, 7)))
    s = (p * (n // len(p) + 1))[:n]
elif kind == "longperiod":
    p = "".join(rng.choice("abcd") for _ in range(max(1, n // 7)))
    s = (p * 9)[:n]
elif kind == "double":
    p = "".join(rng.choice(letters) for _ in range((n + 1) // 2))
    s = (p + p)[:n]
elif kind == "broken":
    s = ["a", "b"] * (n // 2 + 1)
    s = s[:n]
    for _ in range(max(1, n // 5000)):
        s[rng.randrange(n)] = "c"
    s = "".join(s)
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "morse":
    s = "".join("ab"[bin(i).count("1") % 2] for i in range(n))
elif kind == "marks":
    s = ["b"] * n
    for i in range(0, n, rng.choice([2, 3, 4, 6])):
        s[i] = "a"
    s = "".join(s)
elif kind == "sparse":
    s = ["a"] * n
    for i in [0, 6 % n, 10 % n, n - 1]:
        s[i] = "b"
    s = "".join(s)
else:
    s = "".join(rng.choice(["abaab", "ab", "aab"]) for _ in range(n))[:n]
print(s)
