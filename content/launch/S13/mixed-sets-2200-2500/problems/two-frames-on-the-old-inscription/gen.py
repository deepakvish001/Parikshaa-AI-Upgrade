import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, letters = A[1], A[2], A[3]
abc = "abcdefghijklmnopqrstuvwxyz"[:letters]
rnd = lambda m: "".join(rng.choice(abc) for _ in range(m))
if kind == "same":
    s = abc[-1] * n
elif kind == "period":
    piece = rnd(A[4])
    s = (piece * (n // len(piece) + 1))[:n]
elif kind == "broken":
    piece = rnd(A[4])
    row = list((piece * (n // len(piece) + 1))[:n])
    for _ in range(A[5]):
        row[rng.randrange(n)] = rng.choice(abc)
    s = "".join(row)
elif kind == "golden":
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "morse":
    s = "".join("ab"[bin(i).count("1") & 1] for i in range(n))
elif kind == "blocks":
    s = ""
    while len(s) < n:
        s += rng.choice(abc) * rng.randint(1, A[4])
    s = s[:n]
elif kind == "squares":
    s = rnd(1)
    while len(s) < n:
        tail = s[-rng.randint(1, len(s)):]
        s += tail + (rnd(1) if rng.random() < 0.5 else "")
    s = s[:n]
elif kind == "mirror":
    half = rnd((n + 1) // 2)
    s = (half + half[::-1])[:n]
else:
    s = rnd(n)
print(s)
