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
limit = 365 if kind == "none" else 0 if kind == "all" else 5
print(n, limit)
for x in names:
    c = rng.choice([2, 9, 10, 11]) if kind in ("text", "ties") else rng.randint(1, 12)
    d = rng.randint(0, 100) if kind == "none" else rng.choice([4, 5, 6]) if kind in ("ties", "text") else rng.randint(0, 365)
    print(x, c, d)
