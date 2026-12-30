import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, feeds, size, late, kind = A[0], A[1], A[2], A[3], A[4], A[5]
clock = [rng.randint(0, size) for _ in range(feeds)]
live, out = list(range(feeds)), []
quiet = {f: (n // 3 if kind == "silent" and f == feeds - 1 else 0) for f in live}
while len(out) < n - feeds and live:
    ready = [f for f in live if quiet[f] <= len(out)] or live
    f = rng.choice(ready) if kind != "lag" or rng.random() < 0.8 else ready[0]
    if len(live) > 1 and rng.random() < 0.6 / n * feeds:
        live.remove(f)
        out.append(f"close {f}")
        continue
    clock[f] += rng.randint(0, max(1, size // (4 if kind == "slow" else 2)))
    back = rng.choice([0, 0, rng.randint(0, late + 1), rng.randint(0, late + size), rng.randint(0, 2 * (late + size))])
    t = min(10 ** 6, max(0, clock[f] - back))
    out.append(f"sale {f} {rng.choice([2, 12, 7, 101])} {t}")
if kind != "slow":
    rng.shuffle(live)
    out += [f"close {f}" for f in live]
print(len(out) + 1)
print(feeds, size, late)
print("\n".join(out))
