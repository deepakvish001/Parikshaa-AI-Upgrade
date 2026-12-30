import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, limit, rest, probes, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, waiting, now, sick, k = [], [], 0, False, 0
while len(out) < n:
    now += rng.choice([0, 0, 1, 1, 2, 5] if kind != "calm" else [1, 3, 8, rest])
    if rng.random() < 0.06:
        sick = not sick
    if waiting and rng.random() < (0.35 if kind == "late" else 0.55):
        name = waiting.pop(rng.randrange(len(waiting)) if kind == "late" else 0)
        fails = rng.random() < (0.9 if sick else 0.12)
        out.append(f"{'bad' if fails else 'ok'} {now} {name}")
    else:
        k += 1
        out.append(f"ask {now} m{k}")
        waiting.append(f"m{k}")
print(len(out) + 1)
print(limit, rest, probes)
print("\n".join(out))
