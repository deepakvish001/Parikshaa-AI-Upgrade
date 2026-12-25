import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
abc = "abcdefghijklmnopqrstuvwxyz"
def word(k, letters):
    return "".join(rng.choice(abc[:letters]) for _ in range(k))
if kind == "one":
    s = "a" * n
elif kind == "two":
    s = word(n, 2)
elif kind == "many":
    s = word(n, 26)
elif kind == "beat":
    w = word(rng.randint(1, max(1, min(6, n // 3))), 2)
    s = (w * n)[:n]
elif kind == "hurt":
    w = word(rng.randint(1, max(1, min(6, n // 3))), 2)
    s = list((w * n)[:n])
    for _ in range(rng.randint(1, 2)):
        s[rng.randrange(n)] = rng.choice("abc")
    s = "".join(s)
elif kind == "insert":
    # a rhythm with a strange block in it
    w = word(rng.randint(1, 5), 2)
    gap = rng.randint(1, max(1, n // 3))
    t = (w * n)[:max(0, (n - gap) // len(w)) * len(w)]
    at = rng.randint(0, len(t))
    s = t[:at] + word(n - len(t), 3) + t[at:]
elif kind == "ends":
    # different rhythms at the two ends
    k = n // 2
    s = ("ab" * n)[:k] + ("ba" * n)[:n - k] if rng.random() < 0.5 else "a" * k + ("aab" * n)[:n - k]
elif kind == "middle":
    k = rng.randint(n // 3, n - n // 3)
    s = "a" * k + "b" + "a" * (n - k - 1)
elif kind == "six":
    s = ("ab" * n)[:n - 1] + "b"
elif kind == "long":
    w = word(n // 4, 3)
    s = (w * 5)[:n]
elif kind == "fib":
    x, y = "a", "ab"
    while len(y) < n:
        x, y = y, y + x
    s = y[:n]
else:
    s = "a" * (n - 1) + "b"
print(s)
