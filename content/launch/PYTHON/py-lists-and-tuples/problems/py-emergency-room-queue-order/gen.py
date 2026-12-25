import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
names = set()
while len(names) < n:
    names.add("".join(rng.choice("abcdefghij") for _ in range(rng.randint(1, 8 if n > 100 else 3))))
names = sorted(names)
rng.shuffle(names)
print(n)
for i, name in enumerate(names):
    s, a, t = rng.randint(1, 5), rng.randint(0, 110), rng.randint(0, 1440)
    if kind == "onesev":
        s = 3
    elif kind == "edgeage":
        s, a, t = rng.randint(4, 5), rng.choice([59, 60, 61]), rng.randint(0, 2)
    elif kind == "names":
        s, a, t = 2, 70, 100
    elif kind == "time":
        s, a = 5, 30
        t = rng.randint(0, 3)
    elif kind == "sorted":
        s, a, t = 1, 20, i * 1440 // n
    elif kind == "few":
        s, a, t = rng.randint(1, 2), rng.choice([0, 59, 60, 110]), rng.choice([0, 1440])
    print(name, s, a, t)
