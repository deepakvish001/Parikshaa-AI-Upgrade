import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["ICU", "WARD", "OPD"]
print(q)
if kind == "flood":
    for i in range(q):
        if i >= q - 5:
            print("serve")
        else:
            print("s", 1, "ICU", 2, 1 + i % 250, 1 + i // 250)
else:
    used = 0
    for i in range(q):
        r = rng.randint(1, 100)
        if r <= (80 if kind == "fill" else 60):
            if kind in ("dup", "tight"):
                p, k = rng.randint(1, 2), rng.randint(1, 2)
                doses = [rng.randint(1, 2) for _ in range(k)]
            elif kind == "limit":
                p, k = rng.randint(1, 50), rng.randint(1, 4)
                doses = [rng.choice([99, 100, 150, 299, 300, 301, 500]) for _ in range(k)]
            elif kind == "bad":
                p, k = rng.randint(0, 3), rng.randint(0, 3)
                doses = [rng.choice([0, 1, 499, 500, 501, 1000, 5]) for _ in range(k)]
            else:
                p = rng.randint(1, 100000)
                k = rng.randint(1, 3)
                doses = [rng.randint(1, 100) for _ in range(k)]
            dept = names[rng.randint(0, 1)] if kind == "tight" else rng.choice(names)
            print("s", p, dept, k, *doses)
        elif r <= (90 if kind == "fill" else 70):
            print("peek")
        else:
            print("serve")
