import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word(length, letters):
    return "".join(rng.choice(letters) for _ in range(length))
if kind == "same":
    s = "a" * n
elif kind == "period":
    w = word(rng.randint(2, 4), "abc")
    s = (w * (n // len(w) + 1))[:n]
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "morse":
    s = "".join("ab"[bin(i).count("1") % 2] for i in range(n))
elif kind == "two":
    s = word(n, "ab")
elif kind == "many":
    s = word(n, "abcdefghijklmnopqrstuvwxyz")
elif kind == "thrice":
    third = max(1, n // 3)
    w = word(third, "abcdefg")
    s = (w * 4)[:n]
elif kind == "almost":
    third = max(1, n // 3)
    w = word(third, "abcde")
    s = (w + w + w[:-1] + "z" + word(n, "ab"))[:n]
elif kind == "overlap":
    w = "a" * rng.randint(2, max(2, n // 4)) + "b"
    s = (w + w + word(n, "c"))[:n]
else:
    w = word(rng.randint(2, max(2, n // 8)), "ab")
    parts = []
    while sum(map(len, parts)) < n:
        parts.append(w if rng.random() < 0.6 else word(rng.randint(1, 4), "ab"))
    s = "".join(parts)[:n]
print(s)
