import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
abc = "abcdefghijklmnopqrstuvwxyz"


def word():
    return "".join(rng.choice(abc) for _ in range(5))


print(q)
if kind == "crowd":
    people = []
    signs = q * 2 // 3
    print("v v1 ramu")
    for i in range(signs - 1):
        people.append("n%05d" % i)
        print("p", people[-1], rng.choice(["in", "in", "out"]), rng.choice(["v1", "v1", "-", "v2"]))
    for i in range(q - signs):
        print("g", "n%05d" % (50000 + i) if i % 2 else rng.choice(people))
else:
    big = q > 100
    names = [word() for _ in range(q // 5 + 1)] if big else ["a", "b", "c"]
    ids = ["v%d" % i for i in range(1, (50 if big else 3))]
    drivers = ["ramu", "sita", "gopi", "meena"]
    if kind == "good":
        print("v v1 ramu")
        for i in range(q - 1):
            x = names[i // 2 % len(names)]
            print("p %s in v1" % x if i % 2 == 0 else "g %s" % x)
    else:
        weights = {"mix": (3, 2, 4), "nogate": (1, 1, 0), "nobody": (0, 1, 3)}[kind]
        for _ in range(q):
            t = rng.choices("pvg", weights)[0]
            if t == "p":
                print("p", rng.choice(names), rng.choice(["in", "in", "out"]), rng.choice(ids + ["-"]))
            elif t == "v":
                print("v", rng.choice(ids), rng.choice(drivers + drivers + ["-"]))
            else:
                print("g", rng.choice(names))
