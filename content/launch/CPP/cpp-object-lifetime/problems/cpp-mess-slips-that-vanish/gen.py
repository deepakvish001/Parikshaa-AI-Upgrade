import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
al = "abcdefghijklmnopqrstuvwxyz"
print(q)
for i in range(q):
    k = {"one": 1, "two": 2, "three": 3, "four": 4}.get(kind, rng.randint(1, 4))
    n = "a" if kind == "same" else "".join(rng.choice(al) for _ in range(8 if kind == "long" else rng.randint(1, 4)))
    print(k, n)
