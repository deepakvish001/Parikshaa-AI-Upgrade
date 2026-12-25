import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
print(*[rng.randint(0, 1000 if kind == "big" else 3) for _ in range(n)])
for i in range(q):
    if kind == "walk":
        op = "G" if i % 5 == 4 else "N"
    elif kind == "swap":
        op = rng.choice("SSSNG")
    elif kind == "give":
        op = "G" if i % 7 else "N"
    else:
        op = rng.choice("NNGS")
    who = "S" if op == "S" else ("A" if kind == "onlya" else rng.choice("AB"))
    print(op, who)
