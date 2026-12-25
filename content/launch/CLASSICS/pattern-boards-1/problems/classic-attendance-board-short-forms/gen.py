import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]
if kind == "same":
    word = rng.choice("abz") * size
elif kind == "two":
    word = "".join(rng.choice("ab") for _ in range(size))
elif kind == "distinct":
    word = "".join(rng.sample("abcdefghijklmnopqrstuvwxyz", size))
else:
    word = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(size))
print(word)
