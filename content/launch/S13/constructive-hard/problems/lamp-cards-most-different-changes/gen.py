import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, kind = A[1], A[2]
top = 2**k
if kind == "random":
    a, b = rng.sample(range(top), 2)
elif kind == "zero":
    a, b = 0, rng.randint(1, top - 1)
elif kind == "ends":
    a, b = 0, top - 1
elif kind == "back":
    a, b = top - 1, 0
elif kind == "near":
    a = rng.randrange(top)
    b = a ^ 1
elif kind == "opposite":
    a = rng.randrange(top)
    b = a ^ (top - 1)
print(k, a, b)
