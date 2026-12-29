import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, stops, fresh, stale, pause, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
names = [f"s{i + 1}" for i in range(stops)]
out, now, ill = [], 0, kind == "ill"
for _ in range(n):
    now += rng.choice([0, 1, 1, 2, 3]) if rng.random() < 0.9 else rng.choice([fresh, fresh + 1, stale, stale + 1, pause])
    if rng.random() < (0.04 if ill else 0.15):
        ill = not ill
    bad = rng.random() < (0.9 if ill else 0.05)
    answer = "x" if bad else (0 if rng.random() < 0.25 else rng.randint(1, 30))
    out.append(f"{now} {rng.choice(names)} {answer}")
print(n + 2)
print(fresh, stale, pause)
print(*[f"{s}={rng.randint(0, 40)}" for s in names])
print("\n".join(out))
