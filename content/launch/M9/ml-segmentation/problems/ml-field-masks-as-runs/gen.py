import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]


def split(total, parts, zeros):
    cuts = sorted(rng.randint(0, total) for _ in range(parts - 1))
    runs = [y - x for x, y in zip([0] + cuts, cuts + [total])]
    if zeros:
        for _ in range(rng.randint(1, 3)):
            runs.insert(rng.randint(0, len(runs)), 0)
    return runs


out = [str(t)]
for q in range(t):
    what = "C" if kind in ("huge", "compare", "sparse") else "EDC"[q % 3]
    if kind == "photo":
        what = "ED"[q % 2]
    if what == "C":
        if kind == "huge":
            total, n, m = 10 ** 12 - rng.randint(0, 9), size, size - rng.randint(0, size // 3)
            a, b = split(total, n, False), split(total, m, False)
        elif kind == "sparse":
            total = 10 ** 12 - rng.randint(0, 10 ** 9)
            a = split(total, rng.randint(1, size), rng.random() < 0.5)
            b = split(total, rng.randint(1, size), rng.random() < 0.5)
            if rng.random() < 0.3:
                b = list(a)
        else:
            total = rng.randint(1, size * 4)
            a = split(total, rng.randint(1, size), rng.random() < 0.5)
            b = split(total, rng.randint(1, size), rng.random() < 0.5)
            if rng.random() < 0.2:
                b = list(a)
        out += ["C %d %d" % (len(a), len(b)), " ".join(map(str, a)), " ".join(map(str, b))]
        continue
    if kind == "photo":
        H, W = size, 190000 // t // size
    else:
        H, W = rng.randint(1, size), rng.randint(1, size + 2)
    if what == "E":
        out.append("E %d %d" % (H, W))
        stay = rng.choice([0.5, 0.8, 1.0])
        v = rng.randint(0, 1)
        for _ in range(H):
            row = []
            for _ in range(W):
                if rng.random() > stay:
                    v = 1 - v
                row.append(v)
            out.append(" ".join(map(str, row)))
    else:
        runs = split(H * W, rng.randint(1, max(1, H * W // 2)) if kind != "photo" else 5000, rng.random() < 0.5)
        out += ["D %d %d %d" % (H, W, len(runs)), " ".join(map(str, runs))]
print("\n".join(out))
