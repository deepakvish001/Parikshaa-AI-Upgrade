import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, hi = A[1], A[2]
letters = "abc" if kind == "small" else "abcdefghij"
lo = 1 if kind == "small" else hi
for _ in range(2):
    print("".join(rng.choice(letters) for _ in range(rng.randint(lo, hi))))
