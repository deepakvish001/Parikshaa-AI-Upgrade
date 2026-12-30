import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, most, parts, kind = A[0], A[1], A[2], A[3], A[4]
print(n)
for _ in range(n):
    k = rng.randint(1, most) if kind != "full" else most
    p = rng.randint(max(1, parts // 2), parts)
    before = [f"w{i}" for i in range(k)]
    rng.shuffle(before)
    if kind == "uneven":
        old = [rng.choice(before[:max(1, k // 2)] + before) for _ in range(p)]
    else:
        old = [before[i % k] for i in range(p)]
        rng.shuffle(old)
    if rng.random() < 0.3:
        old = [w if rng.random() < 0.7 else "-" for w in old]
    now = list(before)
    r = rng.random()
    if r < 0.6 and k > 1:
        now = now[:-rng.randint(1, max(1, k // 3))]
    if r > 0.4:
        now += [f"n{i}" for i in range(rng.randint(1, max(1, most - len(now))))] if len(now) < most else []
    print(" ".join(sorted(now)), "|", " ".join(old))
