import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, step, per, low, high, rest, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out, now, photos, left = [], 0, 0, 0
while len(out) < n:
    r = rng.random()
    now += rng.choice([0, 0, 1, 1, 2, max(1, step // 2)] if kind != "slow" else [0, 1, step, max(1, rest // 2)])
    if left == 0 and rng.random() < 0.05:
        left = rng.randint(4, 6 * per + 4)
    if left or r < 0.22:
        left = max(0, left - 1)
        photos += 1
        u = rng.choice([0, 1, 2, 9]) if kind == "urgent" else rng.randint(0, 4)
        out.append(f"add {now} f{photos} {u}")
        if left and rng.random() < 0.8:
            continue
    if len(out) < n and rng.random() < 0.55:
        out.append(f"tick {now}")
    if len(out) < n and rng.random() < 0.75:
        out.append(f"{'crash' if rng.random() < 0.25 else 'done'} {now} {rng.choice([1, 1, 1, 2, 3])}")
print(len(out) + 1)
print(step, per, low, high, rest)
print("\n".join(out))
