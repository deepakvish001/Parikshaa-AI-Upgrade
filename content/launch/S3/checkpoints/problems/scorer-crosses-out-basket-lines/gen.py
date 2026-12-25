import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, players, cross, hi = A[1], A[2], A[3], A[4]
pool = []
while len(pool) < players:
    word = "".join(rng.choice("abcdmnrs") for _ in range(rng.randint(1, 8)))
    if word != "none" and word not in pool:
        pool.append(word)
print(q)
for _ in range(q):
    if rng.randint(1, 100) <= cross:
        print("cross")
    else:
        print("add", rng.choice(pool), rng.randint(1, hi))
