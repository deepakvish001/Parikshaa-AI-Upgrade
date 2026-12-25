import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"

def word(length, sigma):
    return "".join(rng.choice(letters[:sigma]) for _ in range(length))

if kind == "one":
    s = "a" * n
elif kind == "two":
    s = word(n, 2)
elif kind == "three":
    s = word(n, 3)
elif kind == "all":
    s = word(n, 26)
elif kind == "period":
    s = (word(rng.randint(2, 5), 3) * n)[:n]
elif kind == "long":
    s = (word(max(1, n // max(2, k)), 4) * n)[:n]
elif kind == "root":
    s = (word(max(1, int(n ** 0.5)), 2) * n)[:n]
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "morse":
    s = "".join("ab"[bin(i).count("1") % 2] for i in range(n))
elif kind == "cut":
    # one letter, broken here and there
    t = ["a"] * n
    for _ in range(max(1, n // 50)):
        t[rng.randrange(n)] = "b"
    s = "".join(t)
elif kind == "copies":
    piece = word(max(1, n // (k + 1)), 26)
    s = ""
    while len(s) < n:
        s += piece + word(rng.randint(0, 2), 26)
    s = s[:n]
print(k)
print(s)
