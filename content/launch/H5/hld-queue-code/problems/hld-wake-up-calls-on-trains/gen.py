import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, seats, far, kind = A[0], A[1], A[2], A[3], A[4]
out, now = [], 0
while len(out) < n:
    now += rng.choice([0, 0, 1, 1, 2, max(1, far // 3)] if kind != "rush" else [0, 0, 0, 1])
    r = rng.random()
    seat = "abc"[rng.randrange(3)] + str(rng.randint(1, seats))
    if r < 0.5:
        at = now + rng.choice([0, 1, 2, far // 2, far, rng.randint(0, far)])
        if rng.random() < 0.1:
            at = max(0, now - rng.randint(1, 5))
        out.append(f"book {now} {seat} {at}")
    elif r < 0.62:
        out.append(f"cancel {now} {seat}")
    elif r < 0.82:
        out.append(f"due {now} {rng.choice([1, 1, 2, 3, 100])}")
    else:
        out.append(f"wait {now}")
print(len(out))
print("\n".join(out))
