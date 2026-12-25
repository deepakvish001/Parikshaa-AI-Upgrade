import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, length, kind = A[0], A[1], A[2], A[3]
print(q)
for _ in range(q):
    n = length if kind == "full" else rng.randint(1, length)
    word = "".join(rng.choice("PF") for _ in range(n))
    if kind == "allP":
        word = "P" * n
    if kind == "allF":
        word = "F" * n
    runs = rng.randint(0, 36)
    if kind == "small":
        runs = rng.randint(0, 6)
    if kind == "five":
        runs = rng.choice([0, 5, 10, 4, 6])
    if kind == "zero":
        runs = 0
    print(word, runs)
