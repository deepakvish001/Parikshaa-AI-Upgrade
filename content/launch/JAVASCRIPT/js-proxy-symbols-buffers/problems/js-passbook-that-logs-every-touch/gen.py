import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
fields = ["id", "balance", "visits", "nominee", "phone", "branch"]
big = 10**6
print(rng.randint(0, big), rng.randint(0, big if kind == "wide" else 50), rng.randint(0, 50))
print(q)
for _ in range(q):
    name = rng.choice(fields)
    r = rng.randint(1, 100)
    value = rng.choice([0, big, rng.randint(0, big if kind == "wide" else 9)])
    if kind == "locked" and r <= 70:
        op = rng.choice(["set", "del"])
        name = rng.choice(["id", "balance", "visits"])
        print(op, name, value) if op == "set" else print(op, name)
    elif kind == "pay" and r <= 70:
        print("pay", rng.randint(1, 1000))
    elif kind == "has" and r <= 70:
        print("has", name)
    elif kind == "gone" and r <= 80:
        name = rng.choice(["nominee", "phone", "branch"])
        op = rng.choice(["set", "del", "get", "has"])
        print(op, name, value) if op == "set" else print(op, name)
    else:
        op = rng.choice(["get", "set", "del", "has", "pay"])
        if op == "pay":
            print("pay", rng.randint(1, 1000))
        elif op == "set":
            print(op, name, value)
        else:
            print(op, name)
