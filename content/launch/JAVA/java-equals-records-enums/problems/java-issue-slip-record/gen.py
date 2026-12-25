import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
m = ["Ravi", "ravi", "Asha", "Ab"]
b = ["Gita", "Atlas", "Kosh", "Ba"]
print(n)
for i in range(n):
    if kind == "copies":
        print("Ravi", "Gita", 20)
    elif kind == "days":
        print("Asha", "Atlas", rng.randint(12, 17))
    elif kind == "max":
        print("".join(rng.choice("abcdefgh") for _ in range(10)), "".join(rng.choice("abcdefgh") for _ in range(10)), 100000 - rng.randint(0, 2))
    elif kind == "free":
        print(rng.choice(m), rng.choice(b), rng.randint(0, 14))
    else:
        print(rng.choice(m), rng.choice(b), rng.choice([0, 13, 14, 15, 40]))
