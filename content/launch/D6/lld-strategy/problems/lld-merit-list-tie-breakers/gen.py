import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
first = ["asha", "bilal", "chitra", "dev", "esha", "farid", "gita", "hari"]
most = 40 if kind == "large" else 8
pool = [f"{rng.choice(first)}{i}" for i in range(most)] if kind == "large" else first[:]
rng.shuffle(pool)
top, old = (100, 30) if kind == "large" else (3, 12)
rows, used, parts = [], [], 0
while len(rows) < q - 1:
    x = rng.random()
    if pool and (x < 0.25 or len(used) < 3):
        used.append(pool.pop())
        rows.append(f"add {used[-1]} {rng.randint(0, top)} {rng.randint(0, top)} {rng.randint(8, old)}")
    elif x < 0.5 and parts < 6:
        k = rng.random()
        rows.append(f"marks {rng.choice(['maths', 'science', 'total'])}" if k < 0.55 else "younger" if k < 0.8 or kind == "own" else "byname")
        parts += 1
    elif x < 0.57 and parts:
        rows.append("flip")
    elif x < 0.61:
        rows.append("pack")
        parts = 1
    elif x < 0.66 or parts >= 6:
        rows.append("clear")
        parts = 0
    elif x < 0.78:
        rows.append("use")
    elif x < 0.88:
        rows.append("names")
    else:
        rows.append(f"rank {rng.choice(used + ['nobody'])}")
rows.append("names")
print(q)
print("\n".join(rows))
