# Args: seed n h tmax mode. Prints one test: n events with non-decreasing minutes in 0..tmax,
# and the hot time h. The last event is always a customer, so the output is never empty.
# Modes: random (glasses and customers mixed, small gaps),
#        rush (batches of glasses, then a pause long enough for many of them to go cold at once),
#        exact (a customer often comes exactly h minutes after a glass, the edge of "still hot"),
#        many (far more customers than glasses, so -1 is common).
import random
import sys

args = sys.stdin.readline().split()
seed, n, h, tmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

step = max(1, (2 * tmax) // max(1, n))
t = rng.randint(0, max(0, tmax // 10))
events = []
made = []
for i in range(n):
    last = i == n - 1
    r = rng.random()
    if mode == "rush":
        block = (i // 40) % 2
        if block == 0:
            kind = "G" if r < 0.85 else "C"
            t += rng.randint(0, 1)
        else:
            kind = "C" if r < 0.7 else "G"
            if r < 0.15:
                t += h + rng.randint(1, max(1, step))
    elif mode == "many":
        kind = "C" if r < 0.75 else "G"
        t += rng.randint(0, step)
    elif mode == "exact":
        kind = "G" if r < 0.5 else "C"
        if kind == "C" and made and rng.random() < 0.6:
            t = max(t, rng.choice(made[-5:]) + h)
        else:
            t += rng.randint(0, max(1, h // 2 + 1))
    else:
        kind = "G" if r < 0.5 else "C"
        t += rng.randint(0, step)
    if last:
        kind = "C"
    t = min(t, tmax)
    if kind == "G":
        made.append(t)
    events.append(f"{kind} {t}")
print(n, h)
print("\n".join(events))
