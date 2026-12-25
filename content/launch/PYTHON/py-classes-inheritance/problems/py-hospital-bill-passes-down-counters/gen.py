import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
base = ["Lab", "Scan", "Pharmacy", "Insurance", "Tax"]
print(q)
for _ in range(q):
    names = rng.sample(base, rng.randint(0, 5))
    if kind == "scan":
        names = [n for n in names if n != "Lab"]
        if "Scan" not in names:
            names.insert(rng.randint(0, len(names)), "Scan")
    if kind == "full":
        names = rng.sample(base, 5)
        if rng.randint(1, 3) > 1 and names.index("Lab") < names.index("Scan"):
            a, b = names.index("Lab"), names.index("Scan")
            names[a], names[b] = names[b], names[a]
    print(len(names), *names)
