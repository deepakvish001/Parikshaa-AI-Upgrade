import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
turns = rng.sample(range(1, 1001), n)
if kind == "up":
    turns.sort()
if kind == "down":
    turns.sort(reverse=True)
if kind == "tiny":
    turns = rng.sample(range(1, n + 1), n)
print(n)
for t in turns:
    w = 500 if kind == "same" else rng.randint(1, 100000)
    print(w, t)
