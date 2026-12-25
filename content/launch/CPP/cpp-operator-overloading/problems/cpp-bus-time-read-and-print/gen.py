import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)


def one():
    if kind == "small":
        return "%02d:%02d" % (rng.randint(0, 9), rng.randint(0, 9))
    if kind == "nine":
        return "%02d:%02d" % (rng.choice([9, 10, 19, 0]), rng.choice([9, 10, 8, 0]))
    if kind == "late":
        return "%02d:%02d" % (rng.randint(20, 23), rng.randint(30, 59))
    return "%02d:%02d" % (rng.randint(0, 23), rng.randint(0, 59))


for _ in range(q):
    a = one()
    print(a, a if kind == "same" else one())
