import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**9
moments = []
if kind == "small":
    xs = sorted(rng.sample(range(0, 3 * n), n))
    hs = [rng.randint(1, 8) for _ in xs]
elif kind == "equal":
    xs = sorted(rng.sample(range(0, 3 * n), n))
    hs = [5] * n
elif kind == "rising":
    xs = sorted(rng.sample(range(0, 3 * n), n))
    hs = sorted(rng.randint(1, 30) for _ in xs)
elif kind == "line":
    xs = sorted(rng.sample(range(0, 2 * n), n))
    k = rng.randint(1, 3)
    hs = [k * (2 * n - v) + 1 for v in xs]
    moments = [(k, 1), (k + 1, 1), (k * 7 - 1, 7), (0, 1)]
elif kind in ("big", "touch"):
    xs = sorted(rng.sample(range(0, top + 1), n))
    hs = [rng.randint(1, top) for _ in xs]
elif kind == "falling":
    xs = sorted(rng.sample(range(0, top + 1), n))
    hs = sorted((rng.randint(1, top) for _ in xs), reverse=True)
elif kind == "outline":
    xs = list(range(n))
    hs = [top - 2 * i * i for i in range(n)]
    moments = [(4 * rng.randint(0, n) + rng.choice([-2, -1, 0]), 1) for _ in range(q)]
    moments = [(max(a, 0), b) for a, b in moments]
else:
    xs = [0] + list(range(top - n + 2, top + 1))
    hs = [top] + list(range(1, n))
    for i in range(n - 1, 0, -1):
        rise, run = top - hs[i], xs[i]
        try:
            a = pow(run, -1, rise)
        except ValueError:
            continue
        b = (a * run - 1) // rise
        if b >= 1:
            moments.append((a, b))
            moments.append((rise - a, run - b))
        if len(moments) >= q:
            break
while len(moments) < q:
    if kind in ("big", "falling", "outline", "precision"):
        moments.append((rng.randint(0, top), rng.randint(1, top)))
    else:
        i, j = sorted(rng.sample(range(n), 2)) if n > 1 else (0, 0)
        if n > 1 and hs[i] >= hs[j] and rng.random() < 0.7:
            moments.append((hs[i] - hs[j], xs[j] - xs[i]))
        elif kind == "touch":
            moments.append((rng.randint(0, 5), rng.randint(1, 5)))
        else:
            moments.append((rng.randint(0, 6), rng.randint(1, 5)))
moments = moments[:q]
rng.shuffle(moments)
print(n, q)
for v, w in zip(xs, hs):
    print(v, w)
for a, b in moments:
    print(a, b)
