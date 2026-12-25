import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

room, q, kind = A[1], A[2], A[3]
print(room, q)
have = 0
for i in range(q):
    if kind == "fill":
        t = 1 if i < q - 3 else 2
    elif kind == "edge":
        t = 1 if i < room else (3 if (i - room) % 4 == 1 else 1 if (i - room) % 4 in (0, 2) else 3)
    elif kind == "drain":
        t = rng.choices([1, 2, 3], weights=[3, 2, 4])[0]
    else:
        t = rng.choices([1, 2, 3], weights=[5, 3, 2])[0]
    if t == 1:
        have += 1
        print(1, rng.randint(1, 100000))
    elif t == 3:
        have = max(0, have - 1)
        print(3)
    else:
        bags = (have + room - 1) // room
        print(2, rng.randint(1, bags + 1), rng.randint(1, min(room, have + 1) + (rng.random() < 0.2)))
