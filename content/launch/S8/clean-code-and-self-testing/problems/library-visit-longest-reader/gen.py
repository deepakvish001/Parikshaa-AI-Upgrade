import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
if mode == "many":
    close = 10**9
    print(n, close)
    for i in range(n):
        print("I", i, i + 1)
else:
    close, people = A[3], A[4]
    print(n, close)
    for t in sorted(rng.randint(0, close) for _ in range(n)):
        print(rng.choice("IO"), t, rng.randint(1, people))
