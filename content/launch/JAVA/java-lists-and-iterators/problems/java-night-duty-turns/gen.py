import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
q = A[3]
names = ["amit", "ravi", "sunil", "neha", "zoya", "om", "tara", "abcdefgh"]
print(n, q)
if kind == "same":
    print(" ".join(["om"] * n))
else:
    print(" ".join(rng.choice(names) for _ in range(n)))
pool = {"mix": "FKVXT", "turn": "FKTT", "flip": "VXT", "huge": "FKT", "same": "FKVXT"}[kind]
for i in range(q):
    op = rng.choice(pool)
    if op in "FK":
        if kind == "huge":
            a = rng.choice([10**18, 10**18 - 1, 2**31, 2**31 + 1, 2**32 + 3, rng.randint(10**12, 10**18)])
        else:
            a = rng.choice([0, 1, n, n + 1, rng.randint(0, 3 * n)])
        print(op, a)
    elif op == "X":
        print(op, rng.randint(1, n), rng.choice([1, n, rng.randint(1, n)]))
    else:
        print(op)
