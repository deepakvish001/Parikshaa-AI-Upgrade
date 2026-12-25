import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, cities, kind = A[1], A[2], A[3]
names = []
while len(names) < cities:
    w = "".join(rng.choice("abcdefg") for _ in range(rng.randint(1, 8 if kind == "long" else 3)))
    if w not in names:
        names.append(w)
print(q)
for i in range(q):
    a = rng.choice(names)
    b = a if kind == "same" else rng.choice(names)
    if kind == "new":
        a = b = "c" + "".join("abcdefghij"[int(d)] for d in str(i))
    big = 1000 if kind == "heavy" else None
    print(a, big or rng.randint(1, 1000), b, big or rng.randint(1, 1000))
