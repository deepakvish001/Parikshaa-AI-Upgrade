import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def num(a, b):
    return "".join(rng.choice("0123456789") for _ in range(rng.randint(a, b)))


print(n)
for _ in range(n):
    s = ""
    for _ in range(rng.randint(0, 3)):
        if kind == "long":
            s += "Rs " + str(rng.randint(1, 9)) + num(16, 29) + " "
        elif kind == "short":
            s += "Rs " + num(1, 5) + " "
        else:
            s += rng.choice(["Rs " + num(1, 9), "train " + num(5, 5), "Rs" + num(4, 6), "rs " + num(4, 6), "Rs  " + num(4, 6), "Rs " + num(4, 8) + "." + num(1, 6), ", ", "PNR " + num(10, 10), "Rs -" + num(4, 4)]) + rng.choice([" ", " ", ""])
    print(s[:120])
