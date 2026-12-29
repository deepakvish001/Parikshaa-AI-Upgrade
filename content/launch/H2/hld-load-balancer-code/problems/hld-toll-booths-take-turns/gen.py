import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, names, kind = A[0], A[1], A[2], A[3]
out, row = [], []
while len(out) < n:
    r = rng.random()
    change = {"calm": 0.1, "mix": 0.4, "storm": 0.7}[kind]
    if r < change or not out:
        if row and rng.random() < 0.5:
            name = rng.choice(row)
            if rng.random() < 0.1:
                name = f"b{rng.randint(1, names)}"
            out.append(f"close {name}")
            if name in row:
                row.remove(name)
        else:
            name = f"b{rng.randint(1, names)}"
            out.append(f"open {name}")
            if name not in row:
                row.append(name)
    else:
        out.append("car")
print(len(out))
print("\n".join(out))
