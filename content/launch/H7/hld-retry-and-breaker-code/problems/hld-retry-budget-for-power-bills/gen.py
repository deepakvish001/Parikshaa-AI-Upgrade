import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, percent, spare, window, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, live, now, sick, k = [], [], 0, kind == "storm", 0
while len(out) < n or not any(x[0] == "f" for x in out):
    now += rng.choice([0, 0, 0, 1, 1, 2] if kind != "slow" else [0, 1, 3, max(1, window // 2), window])
    if rng.random() < 0.03:
        sick = not sick
    if live and rng.random() < (0.6 if sick else 0.2):
        name = live[rng.randrange(len(live))]
        if rng.random() < 0.3:
            live.remove(name)
        out.append(f"fail {now} {name}")
    else:
        k += 1
        live.append(f"b{k}")
        live = live[-12:]
        out.append(f"pay {now} b{k}")
print(len(out) + 1)
print(percent, spare, window)
print("\n".join(out))
