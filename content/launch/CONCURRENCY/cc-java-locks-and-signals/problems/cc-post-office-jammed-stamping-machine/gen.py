import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
limit = rng.choice([1, 5, 50, 1000]) if kind != "nojam" else 1000
print(limit, q)


def weight():
    if kind == "nojam":
        return rng.randint(1, 1000)
    if kind == "alljam" and limit < 1000:
        return rng.randint(limit + 1, 1000)
    if kind == "edge":
        return rng.choice([limit, min(1000, limit + 1), 1])
    if rng.random() < (0.5 if kind == "jammy" else 0.2) and limit < 1000:
        return rng.randint(limit + 1, 1000)
    return rng.randint(1, limit)


for i in range(q):
    if kind == "bags" or rng.random() < 0.5:
        k = 8 if kind == "big" else rng.randint(1, 8 if kind == "bags" else 4)
        text = f"B {k} " + " ".join(str(weight()) for _ in range(k))
    else:
        text = f"S {weight()}"
    if kind == "rival" or rng.random() < 0.3:
        text += f" + {weight()}"
    print(text)
