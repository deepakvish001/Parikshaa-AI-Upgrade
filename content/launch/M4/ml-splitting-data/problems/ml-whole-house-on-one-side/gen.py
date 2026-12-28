import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, h, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(2, n)
    k = min(h, m) if kind == "full" else rng.randint(2, min(h, m))
    percent = rng.randint(1, 99)
    if kind == "high":
        percent = rng.randint(85, 99)
    if kind == "exact":
        k = rng.choice([2, 4, 5, 10])
        m = k * rng.randint(1, max(1, n // k))
        percent = 100 // k * rng.randint(1, k - 1)
    names = rng.sample(range(1000 if m < 500 else 1000000000), k)
    if kind == "exact":
        house = [names[i % k] for i in range(m)]
    elif kind == "giant":
        house = names + [names[0] if rng.random() < 0.7 else rng.choice(names) for _ in range(m - k)]
    else:
        house = names + [rng.choice(names) for _ in range(m - k)]
    rng.shuffle(house)
    if kind != "giant":
        rng.shuffle(names)
    out += ["%d %d %d" % (m, k, percent), " ".join(map(str, house)), " ".join(map(str, names))]
print("\n".join(out))
