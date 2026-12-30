import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, low, high, target, keep, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
import heapq
out, flying, now, k, sick, quiet, up = [], [], 0, 0, False, False, low
while len(out) < n:
    if rng.random() < 0.03:
        sick = not sick
    if rng.random() < 0.04 and kind == "waves":
        quiet = not quiet
    now += 1 if rng.random() < 0.7 else 0
    if quiet:
        now += rng.randint(1, target)
    while flying and flying[0][0] <= now and len(out) < n:
        when, name = heapq.heappop(flying)
        out.append(f"back {now} {name}")
    if len(out) >= n:
        break
    for _ in range(1 if quiet else rng.randint(1, 1 + high // (target + 1) + 1)):
        if len(out) >= n:
            break
        k += 1
        slow = rng.random() < (0.6 if sick else (0.004 if kind == "climb" else 0.03))
        took = target + rng.randint(1, target) if slow else rng.randint(max(1, target // 2), target)
        out.append(f"ask {now} c{k}")
        heapq.heappush(flying, (now + took, f"c{k}"))
if not any(x.startswith("ask") for x in out):
    out[0] = "ask 0 c0"
print(len(out) + 1)
print(low, high, target, keep)
print("\n".join(out))
