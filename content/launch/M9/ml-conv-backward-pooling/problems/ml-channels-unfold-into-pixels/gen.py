import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "wide":
        N, C, H, W, rh, rw = 2, 3, 20, 31, 3, 8
    elif kind == "deep":
        N, C, H, W, rh, rw = 1, 5, 9, 7, 16, 15
    else:
        N, C, H, W = rng.randint(1, 2), rng.randint(1, 4), rng.randint(1, size), rng.randint(1, size)
        rh, rw = rng.randint(1, 4), rng.randint(1, 4)
        if kind == "grey":
            C = 1
        if kind == "square":
            rh = rw = rng.randint(2, 3)
            C, W = rng.choice([rh, rh * rh]), H
        if kind == "single":
            H = W = 1
            C = rng.randint(2, 4)
    way = rng.choice(["up", "down"])
    if kind == "wide":
        way = "up" if seed % 2 else "down"
    out.append("%s %d %d %d %d %d %d" % (way, N, C, H, W, rh, rw))
    lines, wide = (N * C * rh * rw * H, W) if way == "up" else (N * C * H * rh, W * rw)
    out += [" ".join(str(rng.randint(-999, 999)) for _ in range(wide)) for _ in range(lines)]
print("\n".join(out))
