import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        V, d, M, docs, queries, nq, k, marks = 1000, 16, 40, 5000, 40, 32, 20, 20
        if A[0] % 2:
            M, docs, nq, k = 64, 1600, 24, 10
        lo = max(1, 100000 // docs * 2 - M)
        lengths = [rng.randint(lo, M) for _ in range(docs)]
    else:
        V, d, M = rng.randint(3, 9), rng.randint(2, 4), rng.randint(1, 6)
        docs, queries, nq = rng.randint(1, 7), rng.randint(1, 3), rng.randint(1, M)
        k, marks = rng.randint(1, 5), rng.randint(0, 2)
        if kind == "marks":
            marks = rng.randint(2, V - 1)
        lengths = [rng.randint(1, M) for _ in range(docs)]
    while sum(lengths) > 100000:
        lengths[rng.randrange(docs)] = lo
    punct = rng.sample(range(1, V), marks)
    place = [[round(rng.uniform(-0.6, 0.6), 2) for _ in range(d)] for _ in range(M)]
    table = []
    while len(table) < V:
        row = [round(rng.uniform(-1.5, 1.5), 2) for _ in range(d)]
        if all(sum((a + b) ** 2 for a, b in zip(row, p)) > 0.01 for p in place):
            table.append(row)
    texts = [[rng.randint(1, V - 1) for _ in range(size)] for size in lengths]
    if kind == "twin" or kind == "full":
        for i in range(1, docs):
            if rng.random() < (0.5 if kind == "twin" else 0.05):
                texts[i] = texts[rng.randrange(max(0, i - 40), i)][:]
        while sum(map(len, texts)) > 100000:
            texts[rng.randrange(docs)] = [1]
    out += ["%d %d %d %d %d %d %d %d" % (V, d, M, docs, queries, nq, k, marks), " ".join(map(str, punct))]
    out += [" ".join("%.2f" % v for v in row) for row in table + place]
    for i in range(queries):
        size = rng.randint(1, min(M, nq + 2)) if kind != "full" else rng.randint(4, 12)
        texts.append([rng.randint(1, V - 1) for _ in range(size)])
    out += [" ".join(map(str, [len(x)] + x)) for x in texts]
print("\n".join(out))
