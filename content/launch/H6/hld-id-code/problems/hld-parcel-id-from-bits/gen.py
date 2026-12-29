import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, epoch, mb, sb, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, now, used = [], epoch + rng.choice([0, 3]), {}
pool = [rng.randrange(2 ** mb) for _ in range(3)] + [0, 2 ** mb - 1]
while len(out) < n:
    r = rng.random()
    if r < 0.12:
        out.append(f"read {rng.randrange(2 ** rng.choice([mb + sb, mb + sb + 8, 60]))}")
        continue
    if r < 0.24:
        out.append(f"since {max(epoch, now + rng.choice([-9, -2, -1, 0, 0, 1]))}")
        continue
    if rng.random() < (0.15 if kind == "burst" else 0.6):
        now += rng.choice([1, 1, 2, 40])
    m = rng.choice(pool)
    if used.get((now, m), 0) == 2 ** sb:
        now += 1
    used[(now, m)] = used.get((now, m), 0) + 1
    out.append(f"make {now} {m}")
print(len(out) + 1)
print(epoch, mb, sb)
print("\n".join(out))
