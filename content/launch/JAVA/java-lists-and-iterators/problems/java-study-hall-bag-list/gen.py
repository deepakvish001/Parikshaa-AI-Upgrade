import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
hi = {"small": 4, "big": 100000, "same": 1, "index": 10}[kind]
rows = []
size = 0
for i in range(q):
    op = rng.choice("AAADW")
    if kind == "index":
        op = rng.choice("AADDW")
    if op == "A":
        rows.append("A " + str(rng.randint(0, hi)))
        size += 1
    elif op == "D":
        rows.append("D " + str(rng.randint(0, hi)))
    else:
        place = rng.choice([rng.randint(1, max(1, size)), max(1, size), size + 1, 100000])
        rows.append("W " + str(place))
        if place <= size:
            size -= 1
print(len(rows))
print("\n".join(rows))
