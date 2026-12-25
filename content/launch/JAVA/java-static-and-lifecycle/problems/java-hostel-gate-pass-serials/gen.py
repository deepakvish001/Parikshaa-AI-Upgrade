import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["asha", "ravi", "meena", "kabir", "tara"]
print(q)
made = 0


def days():
    if kind == "bad":
        return rng.choice([-100, -1, 0, 31, 100, 5])
    if kind == "edge":
        return rng.choice([0, 1, 30, 31])
    return rng.randint(1, 30)


def serial():
    if kind == "bad" or made == 0 or rng.randint(1, 8) == 1:
        return rng.choice([0, 100, 101 + made, 3000])
    if kind == "same":
        return 101
    return rng.randint(101, 100 + made)


for i in range(q):
    r = rng.randint(1, 10)
    make = {"many": r <= 7, "returns": r <= 3, "same": r <= 2}.get(kind, r <= 4)
    if make:
        d = days()
        made += 1 if 1 <= d <= 30 else 0
        print("issue", rng.choice(names), d)
    elif r <= (9 if kind in ("returns", "same") else 6):
        print("back", serial())
    elif r <= 8:
        print("show", serial())
    else:
        print("out")
