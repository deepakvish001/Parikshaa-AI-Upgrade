import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, kind = A[1], A[2]
print(k)
for _ in range(k):
    if kind == "blank" or (kind == "mix" and rng.randint(1, 4) == 1):
        print(" " * rng.randint(0, 3))
        continue
    words = 1 if kind == "single" else rng.randint(1, 3)
    size = 12 if kind == "long" else 4
    name = " ".join("".join(rng.choice("abcxyzABR") for _ in range(rng.randint(1, size))) for _ in range(words))
    pad = 0 if kind == "clean" else 2
    print(" " * rng.randint(0, pad) + name + " " * rng.randint(0, pad))
