import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, t, top = A[1], A[2], A[3]
names = set()
while len(names) < t:
    names.add("".join(rng.choice("abcdefgh") for _ in range(rng.randint(3, 8))))
names = sorted(names)
print(n)
for _ in range(n):
    a, b = rng.sample(names, 2)
    print(a, rng.randint(0, top), b, rng.randint(0, top))
