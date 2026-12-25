import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
def value():
    if kind == "half":
        return rng.choice([-1, 1]) * rng.randint(0, 12) + 0.5
    if kind == "edge":
        return rng.choice([0, 1, -1, 127, 128, -128, -129, 254, 255, 256, -256, 0.5, 254.5, 255.25, -0.75])
    if kind == "neg":
        return -rng.randint(0, 4000) / 4
    if kind == "huge":
        return rng.choice([-1, 1]) * rng.randint(3000000, 4000000) / 4
    return rng.randint(-2400, 2400) / 4
print(n, q)
for _ in range(q):
    v = value()
    print(rng.choice(["SET", "ADD", "ADD"]), rng.randint(1, n), int(v) if v == int(v) else v)
