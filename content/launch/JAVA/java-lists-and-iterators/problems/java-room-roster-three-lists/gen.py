import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
q = A[3]
names = ["amit", "ravi", "sunil", "neha", "zoya", "om", "tara", "abcdefgh"]
print(n, q)
print(" ".join(rng.choice(names) for _ in range(n)))
pool = {"mix": "WBNDXYZS", "write": "WWBBSS", "add": "XYZZS", "show": "WDSSS"}[kind]
for i in range(q):
    op = rng.choice(pool)
    if op == "S":
        print("S")
    elif op in "XYZ":
        print(op, rng.choice(names))
    else:
        print(op, rng.choice([1, n, rng.randint(1, n)]), rng.choice(names))
