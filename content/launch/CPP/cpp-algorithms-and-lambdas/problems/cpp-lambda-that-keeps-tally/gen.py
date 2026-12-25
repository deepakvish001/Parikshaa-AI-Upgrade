import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
q = A[1]
bonus = rng.randint(0, 10)
if kind == "zero":
    bonus = 0
out = [f"{q} {bonus}"]
for i in range(q):
    p = rng.random()
    s = rng.randint(1, 3)
    if kind == "hits":
        p = p * 0.6
    if kind == "one":
        s = 1
    r = rng.choice([0, 1, 4, 6, 4, 6, 2, 3, 5])
    if kind == "max":
        r = 6
    if p < 0.55:
        out.append(f"H {s} {r}")
    elif p < 0.62:
        out.append(f"E {10 if kind == 'max' else rng.randint(0, 10)}")
    elif p < 0.76:
        out.append(f"B {10 if kind == 'max' else rng.randint(0, 10)}")
    elif p < 0.87:
        out.append(f"N {s}")
    else:
        out.append(f"C {s} {rng.randint(1, 3)}")
print("\n".join(out))
