import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    w = rng.randint(1, 4)
    h = rng.randint(1, 16 // w)
    p = rng.choice([0.0, 0.1, 0.25, 0.5])
elif kind == "narrow":
    w = rng.randint(2, 3)
    h = rng.randint(3, 16 // w)
    p = rng.choice([0.0, 0.1])
else:
    h, w, p = A[2], A[3], A[4] / 100
print(h, w)
for r in range(h):
    if kind == "stripes":
        print("".join("#" if c % 3 == 2 else "." for c in range(w)))
    else:
        print("".join("#" if rng.random() < p else "." for c in range(w)))
