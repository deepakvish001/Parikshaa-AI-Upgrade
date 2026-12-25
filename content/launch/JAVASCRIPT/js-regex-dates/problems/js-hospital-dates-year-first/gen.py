import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def num(k):
    return "".join(rng.choice("0123456789") for _ in range(k))


def date(strict):
    lens = (rng.randint(1, 2), rng.randint(1, 2), 4) if strict else (rng.randint(1, 3), rng.randint(1, 3), rng.randint(2, 5))
    return "/".join(num(k) for k in lens)


print(n)
for _ in range(n):
    s = ""
    for _ in range(rng.randint(0, 5)):
        if kind == "many":
            s += date(True) + " "
        elif kind == "touch":
            s += rng.choice(["1", "/", "", " "]) + date(True) + rng.choice(["1", "/", "", " "])
        else:
            s += rng.choice([date(True), date(False), "bed " + num(2), "/", "a", ", ", "-", " "])
    print(s[:100])
