import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
if kind == "stars":
    print("*a*a*a*a*a*a*b")
    print(size // 200)
    for _ in range(size // 200):
        print("a" * 200)
else:
    letters = "ab"
    if kind == "small":
        print("".join(rng.choice("ab?**") for _ in range(rng.randint(1, size))))
        k = rng.randint(1, 8)
        print(k)
        for _ in range(k):
            print("".join(rng.choice(letters) for _ in range(rng.randint(1, size + 1))))
    else:
        print("".join(rng.choice("aaab?*") for _ in range(100)))
        width = size
        print(20000 // width)
        for _ in range(20000 // width):
            print("".join(rng.choice("aaaab") for _ in range(width)))
