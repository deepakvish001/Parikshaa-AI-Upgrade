import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, m, kind = A[1], A[2], A[3]
print(q)
for _ in range(q):
    n = rng.randint(1, m)
    k = kind if kind != "mix" else rng.choice(["small", "small", "same", "zero", "whole"])
    if k == "small":
        out = ["%d/%d" % (rng.randint(0, 8), rng.randint(1, 12)) for _ in range(n)]
    elif k == "same":
        b = rng.randint(2, 12)
        out = ["%d/%d" % (rng.randint(0, b), b) for _ in range(n)]
    elif k == "zero":
        out = ["0/%d" % rng.randint(1, 20) for _ in range(n)]
    elif k == "whole":
        b = rng.randint(1, 6)
        out = ["%d/%d" % (b * rng.randint(0, 3), b) for _ in range(n)]
    else:
        out = ["%d/%d" % (rng.randint(900, 1000), rng.choice([997, 991, 983, 977, 971, 967, 953, 947, 941, 937, 929, 919])) for _ in range(n)]
    print(*out)
