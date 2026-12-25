import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    if kind == "big":
        print("+" if i < n * 3 // 4 else "-", rng.randint(9000000, 10000000), rng.randint(0, 99))
    elif kind == "minus":
        print("-", rng.randint(9000000, 10000000), 99)
    elif kind == "paise":
        print(rng.choice("+-"), 0, rng.randint(0, 9))
    else:
        print(rng.choice("+-"), rng.randint(0, 5), rng.choice([0, 1, 5, 50, 99, rng.randint(0, 99)]))
