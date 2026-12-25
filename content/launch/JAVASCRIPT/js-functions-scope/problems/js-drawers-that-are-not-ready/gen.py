import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

d, q, kind = A[1], A[2], A[3]
print(d, q)
for _ in range(d):
    k = {"lets": "let", "torn": rng.choice(["torn", "const"])}.get(kind, rng.choice(["let", "const", "var", "torn"]))
    pool = ["null", "false", "nan", "blank", "0"]
    if kind != "falsy":
        pool += [str(rng.randint(-1000, 1000)) for _ in range(5)]
    print(k, rng.choice(pool))
for t in range(q):
    checks = 70 if kind == "checks" else 45
    if t == q - 1 or rng.randint(1, 100) <= checks:
        print("check", 1 if kind == "solo" else rng.randint(1, 2))
    else:
        print("step", rng.randint(1, d))
