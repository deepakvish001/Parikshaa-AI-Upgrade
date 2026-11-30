# Args: seed n q mode. Prints one test: n log lines "t d" and q questions x.
# Taking minutes in increasing order (all lines of 1 minute together), the level never drops below 0.
# Modes:
#   random   - minutes anywhere in 1..10^6, changes of both signs, many lines share a minute
#   grow     - 90% of the changes are large and positive, so the level passes 2^31 (int overflows)
#   sametime - only 1 to 5 different minutes with big + and - lines mixed (input order goes wrong)
#   sorted   - like random, but the lines are already in time order
#   small    - minutes 1..20 and changes -9..9 (the brute checks these)
#   tie      - changes -3..3 only, so the highest level repeats at many minutes
#   anti     - every minute different, large positive changes, every question after the last minute
#              (rescanning all minutes per question is slow, and the level passes 2^31)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**6
T, D = M, M
if mode == "small":
    T, D = 20, 9
elif mode == "tie":
    D = 3
if mode == "sametime":
    k = rng.randint(1, min(n, 5))
elif mode == "anti":
    k = n
elif mode == "small":
    k = rng.randint(1, min(n, T))
else:
    k = rng.randint(max(1, n // 3), n)
times = sorted(rng.sample(range(1, T + 1), k))
counts = [1] * k
for _ in range(n - k):
    counts[rng.randrange(k)] += 1
events = []
level = 0
for t, c in zip(times, counts):
    parts = []
    for _ in range(c):
        if mode in ("grow", "anti") and rng.random() < 0.9:
            parts.append(rng.randint(D // 2, D))
        else:
            parts.append(rng.choice((-1, 1)) * rng.randint(1, D))
    while level + sum(parts) < 0:
        neg = [i for i, v in enumerate(parts) if v < 0]
        parts[rng.choice(neg)] = rng.randint(1, D)
    level += sum(parts)
    events += [(t, v) for v in parts]
if mode != "sorted":
    rng.shuffle(events)
qs = []
for _ in range(q):
    if mode == "anti":
        qs.append(rng.randint(times[-1], M))
        continue
    r = rng.random()
    t = rng.choice(times)
    if r < 0.35:
        x = t
    elif r < 0.55:
        x = max(1, t - 1)
    elif r < 0.7:
        x = min(M, t + 1)
    elif r < 0.8:
        x = rng.choice((1, M))
    else:
        x = rng.randint(1, T + 2)
    qs.append(x)
lines = [f"{n} {q}"]
lines += [f"{t} {v}" for t, v in events]
lines += [str(x) for x in qs]
print("\n".join(lines))
