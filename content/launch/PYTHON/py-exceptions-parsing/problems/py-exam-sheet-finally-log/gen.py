import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def one():
    if kind == "edge":
        return rng.choice(["0", "-1", "1", "34", "35", "100", "101", "-0"])
    if kind == "junk":
        return rng.choice(["ab", "3.5", "--1", "9x", "-", "A"])
    if kind == "big":
        return str(rng.randint(101, 99999))
    r = rng.random()
    if r < 0.6:
        return str(rng.randint(0, 100))
    if r < 0.75:
        return str(rng.randint(-50, 150))
    return rng.choice(["ab", "3.5", "0", "101", "x"])
print(n)
print("\n".join(one() for _ in range(n)))
