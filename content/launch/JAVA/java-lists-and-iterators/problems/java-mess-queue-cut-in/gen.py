import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
names = ["amit", "ravi", "sunil", "neha", "zoya", "kiran", "om", "tara"]
rows = []
size = 0
for i in range(q):
    op = rng.choice("JCCS")
    if kind == "serve":
        op = rng.choice("JCSSS")
    if kind == "join":
        op = rng.choice("JJJS")
    if kind == "front":
        op = rng.choice("CCCS")
    name = rng.choice(names)
    if op == "J":
        rows.append("J " + name)
        size += 1
    elif op == "C":
        place = rng.choice([1, max(1, size), size + 1, size + 2, rng.randint(1, size + 1), 1000000])
        if kind == "front":
            place = 1
        if kind == "tail":
            place = max(1, size)
        rows.append("C " + str(place) + " " + name)
        size += 1
    else:
        rows.append("S")
        size = max(0, size - 1)
print(len(rows))
print("\n".join(rows))
