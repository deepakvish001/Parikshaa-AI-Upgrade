import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["asha", "ravi", "meena", "kabir", "tara"]
print(q)
made = 0
for i in range(q):
    r = rng.randint(1, 10)
    join = {"joins": r <= 9, "asks": r <= 2, "late": i > q // 2 and r <= 6}.get(kind, r <= 5)
    if join:
        made += 1
        print("join", rng.choice(names))
    elif rng.randint(1, 2) == 1:
        print("total")
    else:
        print("show", rng.randint(1, max(1, min(2000, made + 2))))
