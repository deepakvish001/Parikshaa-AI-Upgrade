import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, epoch, bb, sb, slip, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
booths = sorted({0, 2 ** bb - 1, rng.randrange(2 ** bb)})
clock = {b: epoch + rng.randrange(20, 60) for b in booths}
out = []
while len(out) < n:
    b = rng.choice(booths)
    r = rng.random()
    if r < (0.25 if kind == "back" else 0.08):
        clock[b] -= rng.choice([1, 1, max(1, slip - 1), max(1, slip), slip + 1, slip + 2, slip + 9])
    elif r < (0.35 if kind == "full" else 0.65):
        clock[b] += rng.choice([1, 1, 1, 2, 3, slip + 1])
    clock[b] = max(epoch, clock[b])
    out.append(f"{b} {clock[b]}")
print(len(out) + 1)
print(epoch, bb, sb, slip)
print("\n".join(out))
