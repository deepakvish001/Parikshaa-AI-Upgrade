import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = m if kind == "full" else rng.randint(0, m)
    print(n)
    names = "A" if kind == "one" else "AB" if kind == "two" else "ABCDE"
    for i in range(n):
        b = names[i % len(names)] if kind == "turns" else rng.choice(names)
        gap = 0.85 if kind == "sparse" else 0.45
        print(b, "-" if rng.random() < gap else rng.randint(0, 100000 if kind == "full" else 99))
