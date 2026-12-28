import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, V, K, m, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        k, a, v, q = K, n, V, m
    else:
        k = rng.randint(1, K)
        a, v, q = rng.randint(k, max(k, n)), rng.randint(1, V), rng.randint(1, m)
    alpha = rng.choice(["1", "0.5", "0.01", "2.5", "0.0001", "100"]) if kind != "full" else "1"
    box = list(range(k)) + [rng.randrange(k) for _ in range(a - k)]
    rng.shuffle(box)
    like = [[rng.random() ** 4 for _ in range(v)] for _ in range(k)]
    long = [rng.choice([1, 2, 12]) for _ in range(k)]

    def message(b, size):
        row = [0] * v
        for j in rng.choices(range(v), weights=like[b], k=size):
            row[j] += 1
        return row

    out.append("%d %d %d %d %s" % (a, v, k, q, alpha))
    for b in box:
        size = 0 if kind == "empty" and rng.random() < 0.6 else long[b] * rng.randint(1, 4)
        if kind == "same":
            out.append(" ".join(["1"] * v))
        else:
            out.append(" ".join(map(str, message(b, size))))
    out.append(" ".join(map(str, box)))
    for _ in range(q):
        if kind == "long":
            out.append(" ".join(str(rng.randint(0, 1000)) for _ in range(v)))
        else:
            out.append(" ".join(map(str, message(rng.randrange(k), rng.randint(0, 3)))))
print("\n".join(out))
