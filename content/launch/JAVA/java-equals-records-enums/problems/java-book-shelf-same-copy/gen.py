import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
names = ["Gita", "gita", "Atlas", "Kosh", "KOSH", "Ab", "Ba"]
print(n)
for i in range(n):
    if kind == "same":
        print("Gita", 7)
    elif kind == "editions":
        print("Atlas", rng.randint(1, 4))
    elif kind == "case":
        print(rng.choice(names[:2] + names[3:5]), 1)
    elif kind == "distinct":
        print("".join(rng.choice("abcdefgh") for _ in range(10)), 10 ** 9 - i)
    elif kind == "bigsame":
        print(rng.choice(["Atlas", "Kosh"]), 10 ** 9 - rng.randint(0, 3))
    else:
        print(rng.choice(names), rng.randint(1, 3))
