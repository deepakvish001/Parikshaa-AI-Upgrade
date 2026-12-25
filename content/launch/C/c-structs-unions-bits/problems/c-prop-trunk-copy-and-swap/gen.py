import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]

def name():
    return "".join(rng.choice("abc" if kind != "long" else "abcdefghij") for _ in range(20 if kind == "long" else rng.randint(1, 4)))

print(n, q)
for _ in range(n):
    print(name(), *[rng.randint(0, 100000 if kind == "long" else 9) for _ in range(4)])
weights = {"mix": "CSRWP", "copy": "CCCRWPP", "swap": "SSSRWPP", "self": "CSRWP", "long": "CSRWP", "read": "CPPPR"}[kind]
for _ in range(q):
    c = rng.choice(weights)
    i = rng.randint(1, n)
    j = i if kind == "self" and rng.randint(0, 1) else rng.randint(1, n)
    if c in "CS":
        print(c, i, j)
    elif c == "R":
        print(c, i, name())
    elif c == "W":
        print(c, i, rng.randint(1, 4), rng.randint(0, 100000 if kind == "long" else 9))
    else:
        print(c, i)
