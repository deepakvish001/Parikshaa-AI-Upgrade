import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, s, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = s if kind == "full" else rng.randint(1, s)
    b = d if kind == "full" else rng.randint(1, d)
    truth, guess = [], []
    for _ in range(a):
        top = rng.choice([3, 20, 500, 100000]) if kind != "tiny" else 3
        zero = {"full": 0.1, "zeros": 0.6, "tiny": 0.4}.get(kind, 0.0)
        if kind == "zeros" and rng.random() < 0.3:
            zero = 1.0
        row = [0 if rng.random() < zero else rng.randint(1, top) for _ in range(b)]
        truth.append(row)
        guess.append([min(100000, max(0, y + rng.randint(-5, 5))) if rng.random() < 0.8 else rng.randint(0, top) for y in row])
    out.append("%d %d" % (a, b))
    out += [" ".join(map(str, r)) for r in truth + guess]
print("\n".join(out))
