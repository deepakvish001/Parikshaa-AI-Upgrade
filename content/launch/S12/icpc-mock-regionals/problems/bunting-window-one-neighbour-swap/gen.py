import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
n, m, kind = A[1], A[2], A[3]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "same":
    p = "a" * m
    s = "a" * n
elif kind == "lastb":
    p = "a" * (m - 1) + "b"
    s = "a" * n
elif kind == "midb":
    p = "a" * (m // 2) + "b" + "a" * (m - m // 2 - 1)
    s = "a" * n
elif kind == "period":
    p = ("ab" * m)[:m]
    s = ("ab" * n)[:n]
else:
    abc = letters[: {"two": 2, "three": 3, "all": 26, "plant": 2, "plantall": 4}[kind]]
    p = "".join(rng.choice(abc) for _ in range(m))
    s = [rng.choice(abc) for _ in range(n)]
    if kind.startswith("plant"):
        at = 0
        while at + m <= n:
            piece = list(p)
            how = rng.randrange(4)
            if m > 1 and how == 1:
                j = rng.randrange(m - 1)
                piece[j], piece[j + 1] = piece[j + 1], piece[j]
            elif m > 2 and how == 2:
                j, k = rng.sample(range(m), 2)
                piece[j], piece[k] = piece[k], piece[j]
            elif how == 3:
                j = rng.randrange(m)
                piece[j] = rng.choice(abc)
                if m > 1 and rng.random() < 0.5:
                    j = rng.randrange(m - 1)
                    piece[j], piece[j + 1] = piece[j + 1], piece[j]
            s[at:at + m] = piece
            at += m + rng.randrange(3)
    s = "".join(s)
print(s)
print(p)
