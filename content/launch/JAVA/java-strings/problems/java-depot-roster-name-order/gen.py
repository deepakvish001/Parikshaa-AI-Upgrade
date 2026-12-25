import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def word():
    if kind == "tiny":
        return "".join(rng.choice("aAbB") for _ in range(rng.randint(1, 2)))
    if kind == "prefix":
        return rng.choice(["a", "A"]) * rng.randint(1, 10)
    if kind == "case":
        return "".join(rng.choice([c, c.upper()]) for c in rng.choice(["om", "raj", "ravi"]))
    if kind == "mixed":
        return rng.choice("Zabz") + "".join(rng.choice("abcdefgh") for _ in range(rng.randint(0, 9)))
    return "".join(rng.choice("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ") for _ in range(10))
print(n)
for _ in range(n):
    print("_" * rng.choice([0, 0, 1, 3]) + word() + "_" * rng.choice([0, 0, 2]))
