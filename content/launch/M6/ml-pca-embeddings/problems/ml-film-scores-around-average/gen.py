import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    a = n if full else rng.randint(1, n)
    b = d if full else rng.randint(1, d)
    if kind == "single" and rng.random() < 0.5:
        a = 1
    if kind == "square":
        b = a = rng.randint(2, min(n, d))
    level = [rng.randint(5, 95) for _ in range(b)]
    rows = []
    for _ in range(a):
        mood = rng.randint(-20, 20)
        if kind == "same":
            rows.append([level[j] if j % 2 else rng.choice([0, 100]) for j in range(b)])
        else:
            rows.append([min(100, max(0, level[j] + (mood if j % 2 else -mood) + rng.randint(-9, 9))) for j in range(b)])
    out.append("%d %d" % (a, b))
    out += [" ".join(map(str, r)) for r in rows]
print("\n".join(out))
