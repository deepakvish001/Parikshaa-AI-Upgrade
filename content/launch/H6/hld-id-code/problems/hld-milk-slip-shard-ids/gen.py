import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, shards, mb, sb, kind = A[0], A[1], A[2], A[3], A[4], A[5]
base = rng.choice([0, 5, 1000]) if n < 100 else 1700000000
span = 6 if kind == "tight" else 60
used, made, out = {}, [], []
while len(out) < n:
    r = rng.random()
    if r < 0.08:
        out.append(f"read {rng.choice(made)[0] if made and rng.random() < 0.6 else rng.randrange(2 ** 62)}")
    elif r < 0.62 or not made:
        t = base + (rng.randrange(span) if kind != "calm" else len(out) // 3 + rng.choice([0, 0, 0, -1]))
        t = max(0, t)
        f = rng.randrange(1000) if rng.random() < 0.7 else shards * rng.randrange(50)
        s = f % shards
        k = used.get((t, s), 0)
        if k < 2 ** sb:
            used[(t, s)] = k + 1
            made.append((((t << mb) | s) << sb | k, t, s))
        out.append(f"slip {t} {f}")
    else:
        x, t, s = rng.choice(made)
        a = max(0, t - rng.choice([0, 0, 1, 3, 50]))
        b = t + rng.choice([0, 0, 1, 4, 50])
        c = rng.choice([1, 2, 3, 5, 100])
        after = rng.choice(["-", "-", x, x, x, rng.choice(made)[0], 0])
        out.append(f"page {s if rng.random() < 0.9 else rng.randrange(shards)} {a} {b} {c} {after}")
print(len(out) + 1)
print(shards, mb, sb)
print("\n".join(out))
