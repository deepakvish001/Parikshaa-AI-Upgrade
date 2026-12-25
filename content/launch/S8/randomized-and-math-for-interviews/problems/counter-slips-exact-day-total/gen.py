import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, a, b = A[1], A[2], A[3]
def money(length):
    whole = str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(length - 1))
    if rng.random() < 0.15:
        whole = "0"
    return whole + "." + "".join(rng.choice("0123456789") for _ in range(2))
if kind == "mix":
    print(a)
    for _ in range(a):
        print(money(rng.randint(1, b)))
elif kind == "long":
    print(b + 1)
    print("9" * a + ".99")
    for _ in range(b):
        print("0.01")
