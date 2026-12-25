import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
seven = ["WardError", "BedError", "BedFullError", "IsolationFullError", "BedDirtyError", "MedicineError", "StockOutError"]
extra = ["OxygenError", "NightError", "ColdChainError"]
other = ["KeyError", "IndexError", "ValueError", "ZeroDivisionError", "RuntimeError"]
print(q)
for _ in range(q):
    if kind == "is" or (kind == "mix" and rng.randint(1, 4) == 1):
        print("is", rng.choice(seven), rng.choice(seven))
    else:
        pool = {"bed": seven[1:5] + ["OxygenError"], "med": seven[5:] + ["ColdChainError"], "other": other + ["none"], "new": extra}.get(kind, seven + extra + other + ["none"])
        print("raise", rng.choice(pool))
