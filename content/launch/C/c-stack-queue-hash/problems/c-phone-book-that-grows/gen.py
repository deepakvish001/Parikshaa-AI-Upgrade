import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, span, kind = A[1], A[2], A[3]
print(q)
used = []
if kind == "fill":
    keys = rng.sample(range(span + 1), q * 7 // 10)
for i in range(q):
    if kind == "fill":
        if i < len(keys):
            print(1, keys[i], rng.randint(1, 1000000))
        else:
            print(2, rng.choice(keys))
        continue
    store = rng.randint(1, 100) <= (30 if kind == "look" else 80 if kind == "store" else 55)
    if used and rng.randint(1, 100) <= (70 if kind == "same" else 25 if store else 75):
        k = rng.choice(used)
    else:
        k = rng.randint(0, span)
    if store:
        used.append(k)
        print(1, k, 1000000 if kind == "top" else rng.randint(1, 1000000))
    else:
        print(2, k)
