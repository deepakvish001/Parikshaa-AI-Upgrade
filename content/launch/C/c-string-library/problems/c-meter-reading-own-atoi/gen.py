import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, size, kind = A[1], A[2], A[3]
MAX = 9223372036854775807
MIN = -MAX - 1
print(q)
for t in range(q):
    lo, hi = sorted([rng.randint(-60, 60), rng.randint(-60, 60)])
    if kind == "limits":
        lo, hi = rng.choice([(MIN, MAX), (MIN, 0), (0, MAX), (-1000, 1000), (MAX - 5, MAX), (MIN, MIN + 5)])
        v = rng.choice([MAX, MIN, 2 ** 64, 2 ** 64 + 7, -2 ** 64, 10 ** 30, 2 ** 63]) + rng.randint(-3, 3)
        s = str(v)
        if rng.random() < 0.2:
            s += rng.choice(["x", " 1", ".", "-"])
    elif kind == "zeros":
        lo, hi = -100, 100
        s = rng.choice(["", "-", "+"]) + "0" * size + str(rng.randint(0, 120))
    elif kind == "digits":
        s = rng.choice(["", "-"]) + str(rng.randint(1, 9)) * size + rng.choice(["", "", "k"])
    elif kind == "spaces":
        s = " " * size + str(rng.randint(-60, 60)) + " " * rng.randint(0, 3)
    else:
        parts = [" " * rng.choice([0, 0, 1, 2]), rng.choice(["", "", "", "-", "+", "--", "+-", "- "]),
                 "".join(rng.choice("0123456789") for _ in range(rng.choice([0, 1, 1, 2, 2, 3]))),
                 " " * rng.choice([0, 0, 1]), rng.choice(["", "", "", "", "a", ".5", " 3", "-", "L"])]
        s = "".join(parts)
    print(lo, hi)
    print("<" + s + ">")
