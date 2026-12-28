import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, big, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    b, h, w = rng.randint(1, big), rng.randint(1, big), rng.randint(1, big)
    c = rng.choice([1, 2, 3, 3, 4])
    if kind == "square":
        w, c = h, 3
    elif kind == "same":
        b = h = w = c = rng.randint(2, 4)
    elif kind == "grey":
        c = 1
    elif kind == "wide":
        b, h, w, c = 4, 25, 200, 3
    elif kind == "many":
        b, h, w, c = 200, 10, 10, 3
    out.append("%d %d %d %d" % (b, h, w, c))
    for _ in range(b * h):
        row = []
        for _ in range(w):
            row += [min(255, 60 * k + rng.randint(0, 59)) for k in range(c)]
        out.append(" ".join(map(str, row)))
print("\n".join(out))
