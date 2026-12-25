import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
names = set()
while len(names) < n:
    names.add("".join(rng.choice("abcde") for _ in range(rng.randint(1, 8))))
names = list(names)
rng.shuffle(names)
print(n)
for x in names:
    m = 70 if kind in ("same", "marks") else rng.choice([60, 70]) if kind == "few" else rng.randint(0, 100)
    l = 3 if kind == "same" else rng.randint(0, 2) if kind in ("few", "marks") else rng.randint(0, 50)
    print(x, m, l)
