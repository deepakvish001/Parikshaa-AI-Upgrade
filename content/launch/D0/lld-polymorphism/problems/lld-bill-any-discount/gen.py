import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.08:
        rows.append("new")
    elif x < 0.35:
        big = kind == "large"
        rows.append(f"item {rng.randint(1, 10000 if big else 60)} {rng.randint(1, 100 if big else 4)}")
    elif x < 0.6:
        k = rng.choice(["flat", "percent", "round"] if kind != "own" else ["round", "percent"])
        if k == "flat":
            rows.append(f"flat {rng.randint(1, 80)} {rng.randint(1, 200)}")
        elif k == "percent":
            rows.append(f"percent {rng.randint(1, 100 if kind == 'deep' else 40)} {rng.randint(1, 100000 if kind == 'deep' else 60)}")
        else:
            rows.append(f"round {rng.randint(2, 100)}")
    else:
        rows.append(rng.choice(["payable", "payable", "total"]))
rows.append("payable")
print(q)
print("\n".join(rows))
