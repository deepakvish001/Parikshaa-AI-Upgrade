import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
junk = ["abc", "kg", "12kg", "NA", "--", "1,200", "?", "five", "2..5", "7-8", "25kg", "x3"]
for _ in range(t):
    n = m if kind == "full" else rng.randint(0, m)
    print(n)
    row = []
    for _ in range(n):
        if kind == "bad" or (kind != "good" and rng.random() < 0.3):
            row.append(rng.choice(junk))
        elif kind == "whole":
            row.append(str(rng.randint(0, 500)))
        else:
            q = rng.randint(-2000, 2000)
            v = q / 4
            row.append(str(int(v)) if v == int(v) else str(v))
    print(*row)
