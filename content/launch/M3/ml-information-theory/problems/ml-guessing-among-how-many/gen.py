import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    k = m if kind in ("full", "long") else rng.randint(1, m)
    if kind == "long":
        lengths = [n] + [1] * (k - 1)
        rng.shuffle(lengths)
    elif kind == "ones":
        lengths = [1] * k
    else:
        lengths = [rng.randint(1, n) for _ in range(k)]
    row = []
    for size in lengths:
        mood = rng.choice([0.2, 1, 3])
        for _ in range(size):
            v = 0.05 if kind == "even" else rng.random() ** mood
            if kind == "tiny" and rng.random() < 0.3:
                v = 0.000001
            row.append(min(1.0, max(0.000001, v)))
    digits = "%.4f" if kind in ("full", "long") else "%.6f"
    row = [digits % max(v, 0.0001 if digits == "%.4f" else 0.000001) for v in row]
    out += [str(k), " ".join(map(str, lengths)), " ".join(row)]
print("\n".join(out))
