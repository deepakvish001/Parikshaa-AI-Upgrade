import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, q, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for k in range(t):
    m = q if kind in ("full", "far", "log") else rng.randint(1, q)
    first = rng.randint(1, 12)
    mult = rng.choice([1, 2, 2, 3, 4, 5])
    top = rng.choice([30, 300, 3000])
    if kind == "one":
        mult = 1
    if kind == "full":
        mult, first, top = 2 + k % 3, rng.randint(1, 1000), 10**15
    if kind == "far":
        mult, first, top = 1, rng.randint(1, 5), 10**15
    if kind == "log":
        mult, first, top = rng.choice([3, 5, 6, 7, 9, 10, 11, 12, 17, 24, 100, 1000]), rng.choice([1, 2, 3, 7, 10, rng.randint(1, 10**6)]), 10**15
    begins, step, size = [], 0, first
    while step <= top and len(begins) < 60:
        begins.append(step)
        step += size
        size *= mult
    asked = []
    for _ in range(m):
        x = rng.randint(0, top)
        if rng.random() < (1.0 if kind == "log" else 0.4):
            x = max(0, rng.choice(begins) - rng.choice([0, 0, 1]))
        asked.append(x)
    low = rng.choice([0, rng.randint(0, 100) / 10])
    high = round(low + rng.randint(1, 5000) / 10, 1)
    fade = 1 if kind in ("log", "far") else rng.choice([1, 0.5, 0.9, 0.75])
    out.append("%s %s %d %d %s %d" % (high, low, first, mult, fade, m))
    out.append(" ".join(map(str, asked)))
print("\n".join(out))
