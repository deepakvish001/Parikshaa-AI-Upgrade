import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
print(t)
for i in range(t):
    n = max(2, total // t) if kind != "vary" else rng.randint(2, max(2, total // t))
    if kind == "same":
        s = "a" * n
    elif kind == "up":
        s = "".join(sorted(rng.choice("abcdefghij") for _ in range(n)))
    elif kind == "down":
        s = "".join(sorted((rng.choice("abcdefghij") for _ in range(n)), reverse=True))
    elif kind == "pal":
        h = "".join(rng.choice("abc") for _ in range((n + 1) // 2))
        s = h + h[::-1][n % 2:]
    elif kind == "tail":
        s = "b" * (n - 1) + "a"
    else:
        s = "".join(rng.choice("abc" if kind == "few" else "abcdefghijklmnopqrstuvwxyz") for _ in range(n))
    print(s)
