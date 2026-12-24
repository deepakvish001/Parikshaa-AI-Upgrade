import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, size = A[1], A[2]
if kind == "small":
    for _ in range(2):
        print("".join(rng.choice("abc??**") for _ in range(rng.randint(1, size))))
elif kind == "letters":
    print("*" + "".join(rng.choice("abc") for _ in range(size - 2)) + "*")
    print("".join(rng.choice("abc??") if i % 9 else "*" for i in range(size)))
else:
    for _ in range(2):
        print("".join(rng.choice("abcd????*") for _ in range(size - 1)) + "*")
