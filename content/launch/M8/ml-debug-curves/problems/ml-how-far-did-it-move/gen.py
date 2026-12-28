import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, n, s, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def shown(v):
    return repr(v / 1024) if v % 1024 else str(v // 1024)


out = [str(t)]
for _ in range(t):
    layers = k if kind == "full" else rng.randint(1, k)
    rows = n if kind == "full" else rng.randint(1, n)
    low = -rng.randint(1500, 3500) / 1000 + 0.0003
    high = low + rng.randint(300, 1500) / 1000
    out.append("%d %d %.4f %.4f" % (layers, rows, low, high))
    for _ in range(layers):
        size = s if kind == "full" else rng.randint(1, s)
        top = rng.choice([1024, 8192, 65536])
        if kind == "even":
            base = rng.randint(512, 4096)
            w = [rng.choice([-1, 1]) * base for _ in range(size)]
        else:
            w = [rng.randint(-top, top) for _ in range(size)]
            for j in range(size):
                if rng.random() < 0.3:
                    w[j] = rng.choice([0, 0, 1, -1, 2])
        if kind == "zero" and rng.random() < 0.6:
            w = [0] * size
        out.append(str(size))
        out.append(" ".join(map(shown, w)))
        reach = rng.choice([2, 30, 300]) if kind != "far" else 8192
        for _ in range(rows):
            if kind == "even":
                a = rng.randint(1, 5)
                step = [rng.choice([-1, 1]) * a for _ in range(size)]
            else:
                step = [rng.randint(-reach, reach) for _ in range(size)]
            if kind == "zero":
                roll = rng.random()
                if roll < 0.3:
                    step = [0] * size
                elif roll < 0.6 and max(map(abs, w)) <= 8192:
                    step = [-v for v in w]
            w = [p + q for p, q in zip(w, step)]
            out.append(" ".join(map(shown, step)))
print("\n".join(out))
