import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, hi, gap, mode = A[1], A[2], A[3], A[4]
print(q)
now = rng.randint(1, 5)
for i in range(q):
    now += rng.randint(0, gap)
    if mode in ("tie", "wait", "empty"):
        # tie: grime equals the arrival minute, so all waiting buses score the same.
        # wait: long gaps, so an old bus with little grime beats a new dirty one.
        # empty: short bursts of buses followed by many free-bay events with nothing waiting.
        if mode == "tie":
            g = now if rng.random() < 0.6 and i < q - 1 else 0
        elif mode == "wait":
            g = rng.randint(1, hi if hi < 1000 else 1000) if i % 3 < 2 else 0
        else:
            g = rng.randint(1, hi) if i % 10 < 3 else 0
    elif mode == "half":
        g = rng.randint(1, hi) if i < q // 2 else 0
    else:
        g = rng.randint(1, hi) if rng.random() < 0.55 and i < q - 1 else 0
    print(now, g)
