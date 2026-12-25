import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
sigma = A[3] if len(A) > 3 else 2
letters = "abcdefghijklmnopqrstuvwxyz"[:sigma]
def word(k):
    return "".join(rng.choice(letters) for _ in range(k))
if kind == "random":
    s = word(n)
elif kind == "same":
    s = "a" * n
elif kind == "period":
    p = word(sigma + 1)
    s = (p * (n // len(p) + 1))[:n]
elif kind == "fib":
    a, b = "b", "a"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "morse":
    s = "".join("ab"[bin(i).count("1") % 2] for i in range(n))
elif kind == "uneven":
    k = max(1, n // 5)
    w = word(k)
    gap = max(0, n - 3 * k)
    near = rng.randrange(0, max(1, gap // 8 + 1))
    s = (w + word(near) + w + word(gap - near) + w)[:n]
    if rng.randrange(2):
        s = s[::-1]
elif kind == "runs":
    s = ""
    while len(s) < n:
        s += rng.choice(letters) * rng.randrange(1, max(2, n // 6))
    s = s[:n]
else:
    w = word(max(1, n // 3 - 1))
    s = w + "c" + w + "d" + w
    s = s[:n]
print(s)
