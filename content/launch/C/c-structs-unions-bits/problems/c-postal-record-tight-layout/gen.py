import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
types = {"mix": ["char", "short", "int", "double"], "small": ["char", "short"], "one": ["int"], "ends": ["char", "double"], "long": ["char", "short", "int", "double"]}[kind]
print(n)
names = rng.sample(range(100000), n)
for i in range(n):
    c = rng.randint(900, 1000) if kind == "long" else rng.randint(1, 5)
    print("m%d" % names[i], rng.choice(types), c)
