import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
q = A[2]
rows = []
for i in range(q):
    op = rng.choice("AAAS")
    if kind == "often":
        op = rng.choice("AS")
    if op == "A":
        if kind == "rising":
            d = min(1000, 1 + i // 3)
        elif kind == "falling":
            d = max(1, 1000 - i // 3)
        elif kind == "same":
            d = 5
        else:
            d = rng.randint(1, 8 if kind == "small" or kind == "often" else 1000)
        rows.append("A " + str(d))
    else:
        if kind == "same":
            t = rng.choice([5, 6])
        elif kind == "rising":
            t = min(1000, 1 + i // 4)
        elif kind == "falling":
            t = max(1, 1000 - i // 4)
        else:
            t = rng.randint(1, 9 if kind == "small" or kind == "often" else 1000)
        rows.append("S " + str(t))
print(len(rows))
print("\n".join(rows))
