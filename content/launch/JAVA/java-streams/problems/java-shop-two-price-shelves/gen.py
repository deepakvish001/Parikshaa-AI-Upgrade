import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, cap, kind = A[1], A[2], A[3]
words = ["soap", "chai", "atta", "ghee", "oil", "salt", "gur", "rice", "pen", "milk"]
def name():
    if kind == "long":
        return "".join(rng.choice("abcdefgh") for _ in range(10))
    return rng.choice(words)
print(n, cap)
for i in range(n):
    if kind == "low":
        p = rng.randint(0, cap)
    elif kind == "high":
        p = rng.randint(cap + 1, max(cap + 1, min(1000000, cap + 50)))
    elif kind == "edge":
        p = max(0, min(1000000, cap + rng.randint(-1, 1)))
    elif kind == "equal":
        p = cap
    else:
        p = rng.randint(0, min(1000000, 2 * cap + 1))
    print(name(), p)
