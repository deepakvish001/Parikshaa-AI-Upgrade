import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, names, kind = A[1], A[2], A[3]
print(q)
def nm():
    return f"j{rng.randint(1, names)}"
def dl():
    if kind == "same":
        return rng.choice([0, 0, 5])
    if kind == "far":
        return rng.randint(0, 1000)
    return rng.randint(0, 8)
def pr():
    return 5 if kind == "flat" else rng.randint(0, 2 if kind == "same" else 9)
for i in range(q - 1):
    p = rng.random()
    if p < 0.55:
        row = ["add", nm(), dl(), pr()]
        e = rng.random()
        if e < (0.6 if kind == "chain" else 0.2):
            row += ["spawn", nm(), rng.choice([0, 0, dl()]), pr()]
        elif e < (0.85 if kind == "kill" else 0.3):
            row += ["kill", nm()]
        print(*row)
    elif p < (0.8 if kind == "kill" else 0.65):
        print("cancel", nm())
    else:
        print("run", dl())
print("run", 1000 if kind != "short" else 3)
