import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[4]
n, q, r = A[1], A[2], A[3]
rooms = rng.sample(range(1, max(r * 3, 10)), r)
if kind == "huge":
    rooms = rng.sample(range(1, 1000001), r)
print(n, q)
size = {}
for _ in range(n):
    x = rooms[0] if kind == "crowd" and rng.random() < 0.02 else rng.choice(rooms)
    name = "".join(rng.choice("abcd") for _ in range(rng.randint(1, 3)))
    size[x] = size.get(x, 0) + 1
    print(x, name)
total = 0
for _ in range(q):
    if kind == "miss" or rng.random() < 0.4:
        x = rng.randint(1, 1000000)
    else:
        x = rng.choice(rooms)
    if total + size.get(x, 0) > 90000:
        x = 1000000 if 1000000 not in size else 999999
    total += size.get(x, 0)
    print(x)
