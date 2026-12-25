import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
used = set()
high = {"ties": 1, "mix": 5, "wide": 1000, "late": 0}[kind]
lists = 0
for n in range(q):
    op = rng.choices(["add", "go", "list", "first", "last"], [6, 2, 1, 1, 1])[0]
    if op == "list" and q > 200:
        lists += 1
        if lists > 25:
            op = "go"
    if op == "add":
        no = rng.randint(1, 100000 if q > 100 or kind == "wide" else 3 * q)
        while no in used:
            no = rng.randint(1, 100000)
        used.add(no)
        late = 7 if kind == "late" else rng.randint(0, high)
        riders = rng.randint(0, high if kind != "late" else 2)
        print("add", no, late, riders)
    else:
        print(op)
