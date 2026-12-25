import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["gate", "stall", "cow"] if kind != "wide" else [a + b for a in "abcdefghij" for b in "abcdefghij"]
types = ["int", "num", "str", "list"]
print(q)
for i in range(q):
    r = rng.randint(1, 100)
    puts = {"mix": 45, "wide": 75, "counts": 55, "gets": 35, "sneaky": 45, "dels": 45}[kind]
    if r <= puts:
        op = rng.choice(["int", "num", "str", "words", "nums"])
        if op in ("str", "words"):
            v = rng.choice(["red", "blue", "mela"])
        else:
            v = rng.choice([0, -1000000000, 1000000000, rng.randint(-20, 20)])
        print(op, rng.choice(names), v)
        continue
    pool = {"mix": ["get", "del", "count", "sneak"], "wide": ["count", "get"], "counts": ["count", "count", "del"],
            "gets": ["get", "get", "del"], "sneaky": ["sneak", "sneak", "get", "count"], "dels": ["del", "del", "get", "count"]}[kind]
    op = rng.choice(pool)
    if op == "count":
        print("count", rng.choice(types + ["any"]))
    else:
        print(op, rng.choice(types), rng.choice(names))
