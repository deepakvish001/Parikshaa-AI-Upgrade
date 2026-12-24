import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
if kind == "stars":
    print("*" * 8 + "a")
    print("a" * size)
elif kind == "small":
    print("".join(rng.choice("ab?**") for _ in range(rng.randint(1, size))))
    print("".join(rng.choice("ab") for _ in range(rng.randint(1, size + 2))))
elif kind == "many":
    print("*a" * 100 + "*")
    print("a" * size)
else:
    print("".join(rng.choice("ab?*****") for _ in range(size // 3)))
    print("".join(rng.choice("aaab") for _ in range(size)))
