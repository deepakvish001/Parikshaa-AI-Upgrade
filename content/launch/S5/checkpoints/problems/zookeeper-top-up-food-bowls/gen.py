import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, mode = A[1], A[2]
ops = []
if mode == "pile":
    half = q // 2
    ops = [f"1 {rng.randint(1, 10**6)}" for _ in range(half)]
    ops += [f"3 {rng.randint(half // 2, half)} {rng.randint(1, 1000)}" for _ in range(q - half - 100)]
    ops += ["2"] * 100
else:
    size = 0
    for _ in range(q - 1):
        roll = rng.randint(1, 10)
        if roll <= 4:
            ops.append(f"1 {rng.randint(1, 50 if mode == 'small' else 10**6)}")
        elif roll <= 7:
            ops.append("2")
        else:
            top = 6 if mode == "small" else max(1, q // 10)
            ops.append(f"3 {rng.randint(1, top)} {rng.randint(1, 9 if mode == 'small' else 1000)}")
    ops.append("2")
print(len(ops))
for op in ops:
    print(op)
