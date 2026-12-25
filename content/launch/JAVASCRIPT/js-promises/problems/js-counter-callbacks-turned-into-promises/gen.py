import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, c, q, kind = A
rows = [f"{c} {q}", " ".join(str(rng.randint(0, 1000 if kind != "zero" else 3)) for _ in range(c))]
jobs = {"mix": ["sum", "pair", "bill", "none", "fail", "throw", "twice", "blank"], "errors": ["fail", "fail", "throw", "sum"], "zero": ["sum", "pair", "bill", "none", "fail", "throw", "twice"], "shapes": ["pair", "none", "sum", "blank"], "bills": ["bill", "sum", "twice"]}[kind]
for _ in range(q):
    job = rng.choice(jobs)
    k = rng.randint(1 if job in ("fail", "throw") else 0, 5)
    top = 2 if kind == "zero" else 1000
    nums = [0 if kind == "zero" and rng.random() < 0.6 else rng.randint(0, top) for _ in range(k)]
    rows.append(" ".join([str(rng.randint(1, c)), rng.choice(["now", "later"]), job, str(k)] + [str(x) for x in nums]))
print("\n".join(rows))
