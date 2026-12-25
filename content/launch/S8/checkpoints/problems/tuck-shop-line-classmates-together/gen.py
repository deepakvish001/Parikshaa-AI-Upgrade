import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, mode = A[1], A[2]
print(q)
if mode == "long":
    half = q * 3 // 4
    for i in range(1, half + 1):
        print("J", i, i)
    for i in range(half, q - 1):
        print("L", 100000)
    print("S")
else:
    students = max(2, min(100000, q // 2))
    classes = 3 if q < 100 else rng.choice([5, 1000])
    rows = []
    for i in range(q):
        r = rng.random()
        if r < 0.55:
            rows.append(f"J {rng.randint(1, students)} {rng.randint(1, classes)}")
        elif r < 0.75:
            rows.append(f"L {rng.randint(1, students)}")
        else:
            rows.append("S")
    rows[-1] = "S"
    print("\n".join(rows))
