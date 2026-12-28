import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
def num():
    return str(rng.randint(-9, 9) or 4) if kind != "real" else "%.2f" % rng.uniform(-1000, 1000)
for _ in range(t):
    d = rng.randint(1, 3)
    shape = [rng.randint(1, size) for _ in range(d)]
    if kind == "table":
        shape = [size, 8]
    if kind == "long":
        shape = [size, 40]
    d, n = len(shape), 1
    for s in shape:
        n *= s
    wide = n // shape[0]
    m = q if kind in ("table", "long") else rng.randint(1, q)
    out += [" ".join(map(str, [d] + shape + [m])), " ".join(num() for _ in range(n))]
    for j in range(m):
        if kind == "rows" or kind == "table" and j % 2 == 0 or kind != "long" and rng.random() < 0.5:
            lens = [3500 // m] if kind == "table" else [rng.randint(1, 4) for _ in range(rng.randint(1, 2))]
            count = 1
            for s in lens:
                count *= s
            picked = [rng.randrange(-shape[0], shape[0]) for _ in range(count)]
            blank = rng.randrange(shape[0]) if rng.random() < 0.7 else "none"
            if kind == "blank":
                blank = shape[0] - 1
                picked = [rng.choice([-1, blank, 0]) for _ in picked]
            out += ["rows %s %s ;" % (blank, " ".join(map(str, lens))), " ".join(map(str, picked)), " ".join(num() for _ in range(count * wide))]
        else:
            axis = rng.randrange(d) if kind != "long" else 1
            lens = shape[:]
            lens[axis] = rng.randint(1, 5) if kind != "long" else 60
            count = 1
            for s in lens:
                count *= s
            picked = [rng.randrange(-shape[axis], shape[axis]) for _ in range(count)]
            out += ["along %d %s ;" % (axis - d if rng.random() < 0.5 else axis, " ".join(map(str, lens))), " ".join(map(str, picked)), " ".join(num() for _ in range(count))]
print("\n".join(out))
