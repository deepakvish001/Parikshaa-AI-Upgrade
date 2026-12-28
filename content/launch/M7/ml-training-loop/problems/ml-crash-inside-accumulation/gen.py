import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, plates, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    N = n if kind in ("full", "ones") else rng.randint(1, n)
    V = max(1, N // 2)
    d = 5 if kind == "full" else rng.randint(1, 4)
    plate = {"full": 40, "ones": 1}.get(kind, rng.randint(1, max(1, min(N, N // 3 + 1))))
    each = -(-N // plate)
    group = rng.randint(2, 6) if kind in ("full", "ones", "mix") else rng.randint(1, 4)
    epochs = max(1, plates // each)
    if kind == "mix":
        epochs = rng.randint(1, epochs)
    warm, half = rng.choice([1, 2, 5, 20]), rng.choice([1, 3, 10, 50])
    patience = rng.choice([1, 2, 3])
    gain = rng.choice([0.0005, 0.001, 0.05])
    rate = rng.choice([0.02, 0.05, 0.1])
    clip = rng.choice([0.5, 2, 100])
    if kind == "patient":
        patience, gain, half = rng.choice([3, 4, 5]), 0.05, 3
    if kind in ("full", "ones"):
        patience, warm, half, rate, clip, gain = 1000, 1000, 1000, 0.02, 1, 0
    total = epochs * each
    if kind == "ones":
        turns = [1] * min(5000, total)
    elif kind == "full":
        turns = [rng.randint(0, 5) for _ in range(300)]
    else:
        turns, left = [], rng.randint(0, total + 3)
        while len(turns) < 12 and (left > 0 or not turns):
            turns.append(rng.randint(0, max(1, min(left, 2 * group + 1))))
            left -= turns[-1]
        if kind == "patient":
            turns = [each] * min(epochs, 60)
    out.append(" ".join(map(str, (N, V, d, plate, group, warm, half, patience, epochs, len(turns)))))
    out.append("%s %s %s" % (rate, clip, gain))
    out.append(" ".join("%.2f" % rng.uniform(-4, 4) for _ in range(d)))
    out.append(" ".join(map(str, turns)))
    true = [rng.uniform(-3, 3) for _ in range(d)]
    for _ in range(N + V):
        x = [round(rng.uniform(-1.5, 1.5), 2) for _ in range(d)]
        y = sum(a * b for a, b in zip(true, x)) + rng.gauss(0, 1)
        out.append(" ".join("%.2f" % q for q in x + [max(-20, min(20, y))]))
print("\n".join(out))
