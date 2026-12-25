import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m = A[1]
q = A[2]
kind = A[3]
chars = "abcdefghij0123456789"
print("".join(rng.choice(chars) for _ in range(m)))
print(q)
for _ in range(q):
    way = rng.choice(["back", "swap"])
    a = rng.randint(-m - 2, m + 2)
    b = rng.randint(-m - 2, m + 2)
    if kind == "far":
        a = rng.choice([-200, -m - 1, -m, 0, m, m + 1, 200])
    if kind == "neg":
        a = -rng.randint(1, m)
        b = -rng.randint(0, m)
    if kind == "crossed":
        a, b = max(a, b), min(a, b)
    print(way, a, b)
