import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

length, q, style = A[1], A[2], A[3]
q = min(q, 100000)
print(length, q)
have, spots = set(), []
for _ in range(q):
    if spots and (len(have) >= length - 1 or (style == 0 and rng.random() < 0.4)):
        i = rng.randrange(len(spots))
        spots[i], spots[-1] = spots[-1], spots[i]
        x = spots.pop()
        have.discard(x)
        print("remove", x)
    else:
        x = rng.randrange(1, length)
        while x in have:
            x = rng.randrange(1, length)
        have.add(x)
        spots.append(x)
        print("add", x)
