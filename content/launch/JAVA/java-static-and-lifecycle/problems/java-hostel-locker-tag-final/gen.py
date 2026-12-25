import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["asha", "ravi", "meena", "kabir", "tara"]
print(q)
sizes = []


def value():
    if kind == "small":
        return rng.randint(-2, 2)
    if kind == "huge":
        return rng.choice([-10**9, 10**9, 0])
    return rng.randint(-10**9, 10**9)


for t in range(q):
    r = rng.randint(1, 10)
    make = {"makes": r <= 6, "fixes": r <= 1, "shows": r <= 2}.get(kind, r <= 4)
    if not sizes or make:
        k = 8 if kind == "huge" else rng.randint(1, 3 if kind != "one" else 1)
        sizes.append(k)
        print("make", rng.choice(names), k, *[value() for _ in range(k)])
    elif r <= (3 if kind == "shows" else 8):
        j = rng.randint(1, len(sizes))
        sizes.append(sizes[j - 1])
        print("fix", j, rng.randrange(sizes[j - 1]), value())
    else:
        print("show", rng.randint(1, len(sizes)))
