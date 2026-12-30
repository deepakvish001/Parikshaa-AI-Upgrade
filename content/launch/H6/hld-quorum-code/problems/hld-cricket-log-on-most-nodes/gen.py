import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, count, n, most, size, kind = A[0], A[1], A[2], A[3], A[4], A[5]
balls = ["0", "1", "2", "4", "6", "W"]
top = max(4, min(90, size + 2))
owner = {t: (rng.randrange(1, n) if rng.random() < 0.6 else 0) for t in range(1, top)}


def grow(log, who, length):
    """Go on with a log in terms that only `who` ever wrote in, so equal terms mean equal beginnings."""
    log = list(log)
    now = log[-1][0] if log else 0
    mine = [t for t in range(now + 1, top) if owner[t] == who]
    while len(log) < length and mine:
        t = mine[0]
        for _ in range(rng.randint(1, 3)):
            if len(log) < length:
                log.append((t, rng.choice(balls)))
        mine = mine[rng.randint(1, 3):]
    return log


main_log = grow([], 0, size)
logs = [main_log]
for f in range(1, n):
    keep = rng.randint(0, len(main_log)) if kind != "near" else max(0, len(main_log) - rng.randint(0, 2))
    log = main_log[:keep]
    if rng.random() < 0.7:
        log = grow(log, f, min(60, keep + rng.randint(1, size)))
    logs.append(log)
rows = [f"{n} {most}"]
for i, log in enumerate(logs):
    low = log[-1][0] if log else 1
    term = top if i == 0 else rng.randint(low, top - 1)
    if kind == "higher" and i == n - 1:
        term = top + 1
    rows.append(" ".join([str(term)] + [f"{t}:{b}" for t, b in log]))
waiting = 0
while len(rows) < count:
    x = rng.random()
    if x < 0.03 * most:
        rows.append(f"ball {rng.choice(balls)}")
    elif x < 0.03 * most + 0.3 or (waiting == 0 and x < 0.97):
        f = rng.randint(1, n - 1)
        if kind == "higher" and f == n - 1 and rng.random() < 0.8:
            f = 1
        rows.append(f"send {f}")
        waiting += 1
    else:
        word = rng.choices(["give", "copy", "lose"], [90, 14 if kind == "late" else 4, 6])[0]
        place = 0 if rng.random() < (0.35 if kind == "late" else 0.75) else rng.randrange(12)
        rows.append(f"{word} {place}")
        if word == "lose" or (word == "give" and rng.random() < 0.5):
            waiting = max(0, waiting - 1)
print(len(rows))
print("\n".join(rows))
