import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, most, kind = A[0], A[1], A[2], A[3]


def nums(n):
    return " ".join("%g" % (rng.randint(-1000, 1000) / rng.choice([10, 100])) for _ in range(n))


out = [str(t)]
for _ in range(t):
    d = rng.randint(1, 4)
    shape = [rng.randint(1, 4) for _ in range(d)]
    if kind == "square":
        shape = [rng.randint(2, 4)] * rng.randint(2, 3)
    if kind == "full":
        shape = rng.choice([[50, most // 50], [most // 100, 100], [10, 20, most // 200], [most]])
    d = len(shape)
    size = 1
    for s in shape:
        size *= s
    q = 5 if kind == "full" else rng.randint(1, 4)
    out += [" ".join(map(str, [d] + shape)), nums(size), str(q)]
    for _ in range(q):
        how = kind if kind in ("sum", "mean") else rng.choice(["sum", "mean"])
        axes = rng.sample(range(d), rng.randint(1, d))
        if kind == "full" and d > 1:
            axes = [rng.randrange(d)]
        left = 1
        for i, s in enumerate(shape):
            if i not in axes:
                left *= s
        said = " ".join(str(a - d if rng.random() < 0.4 else a) for a in axes)
        if rng.random() < 0.15:
            said, left = "all", 1
        out += ["%s %d %s" % (how, rng.randint(0, 1) if kind != "square" else int(rng.random() < 0.2), said), nums(left)]
print("\n".join(out))
