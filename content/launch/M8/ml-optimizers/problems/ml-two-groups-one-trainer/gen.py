import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, p, steps, kind = A[0], A[1], A[2], A[3], A[4]
heads = ["stem", "block1", "block2", "block10", "head", "neck"]
tails = ["weight", "bias", "scale", "norm.weight", "head.bias", "table"]
out = [str(t)]
for _ in range(t):
    q = p if kind == "big" else rng.randint(1, p)
    T = steps if kind == "big" else rng.randint(1, steps)
    r = rng.randint(1, 6)
    if kind == "frozen":
        r = 1
    out.append("%d %d %d" % (q, T, r))
    for i in range(r):
        k = rng.choice(["dim", "start", "end"])
        if kind == "dim":
            k = "dim"
        v = str(rng.randint(1, 3)) if k == "dim" else rng.choice(heads + ["block", "block1."]) if k == "start" else rng.choice(tails + ["ight", ".bias"])
        if kind == "same":
            k, v = rng.choice([("start", "block"), ("end", "weight"), ("dim", "2")])
        out.append("%s %s %.3f %.3f %.2f" % (k, v, rng.uniform(0.01, 0.6), rng.choice([0, rng.uniform(0.05, 0.9)]), rng.choice([0, 0.5, 0.9, rng.uniform(0, 0.98)])))
    out.append(" ".join("%.3f" % rng.choice([1, rng.random()]) for _ in range(T)))
    names = [h + "." + s for h in heads for s in tails]
    rng.shuffle(names)
    for i in range(q):
        axes = rng.choice([1, 1, 2, 2, 2, 3, 4])
        if kind == "big":
            shape = rng.choice([[110], [11, 10], [5, 22, 1]])
        else:
            shape = [rng.choice([1, 1, 2, 3]) for _ in range(axes)]
        size = 1
        for x in shape:
            size *= x
        out.append("%s %d %s" % (names[i], len(shape), " ".join(map(str, shape))))
        out.append(" ".join("%.3f" % rng.uniform(-9, 9) for _ in range(size)))
        for _ in range(T):
            out.append(" ".join("%.3f" % rng.uniform(-3, 5) for _ in range(size)))
print("\n".join(out))
