import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
kind = A[2]
low = "abcdefghijklmnopqrstuvwxyz"
print(n)
for _ in range(n):
    words = [rng.choice(low.upper()) + "".join(rng.choice(low) for _ in range(rng.randint(0, 4))) for _ in range(rng.randint(1, 2))]
    name = " ".join(words)
    left = rng.randint(0, 3)
    right = rng.randint(0, 3)
    token = rng.randint(0, 99999)
    rotis = rng.randint(0, 20)
    if kind == "small":
        token = rng.randint(0, 12)
        rotis = rng.randint(0, 3)
    if kind == "wide":
        token = rng.randint(9990, 10010)
    if kind == "full":
        token = rng.randint(10000, 99999)
        rotis = 20
    print(f"{token} {rotis} {' ' * left}{name}{' ' * right}")
