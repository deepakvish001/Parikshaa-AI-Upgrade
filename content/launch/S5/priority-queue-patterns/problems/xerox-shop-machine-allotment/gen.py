# Args: seed t n m maxs maxd [mode]. Prints one test file with t days.
# n = 0 picks a random n in 1..8 per day; m = 0 picks a random m in 1..4 per day.
# Arrival minutes are in 0..maxs, durations in 1..maxd, and the jobs are written in a shuffled order.
# Modes: random (default),
#        rush (every job arrives in the first maxs // 20 + 1 minutes: long waits, all machines busy),
#        ties (arrivals take only 3 different values: many jobs arrive in the same minute),
#        gap (bursts with quiet gaps between them, so several machines are free at once with
#             different free minutes: taking the earliest-free machine instead of the smallest number fails),
#        long (one machine is the bottleneck: m = 1 and long jobs, so the total wait passes 2^31),
#        exact (waves of m jobs, each wave arriving the very minute the last one ends: no waiting),
#        sync (twice as many jobs as machines per wave, equal lengths: many machines free together).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, m0, maxs, maxd = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    m = m0 if m0 > 0 else rng.randint(1, 4)
    jobs = []
    if mode == "rush":
        top = maxs // 20 + 1
        jobs = [(rng.randint(0, top), rng.randint(maxd // 2 + 1, maxd)) for _ in range(n)]
    elif mode == "ties":
        vals = [rng.randint(0, maxs) for _ in range(3)]
        jobs = [(rng.choice(vals), rng.randint(1, maxd)) for _ in range(n)]
    elif mode == "gap":
        cur = 0
        while len(jobs) < n:
            burst = rng.randint(1, max(1, m))
            for _ in range(min(burst, n - len(jobs))):
                jobs.append((min(maxs, cur + rng.randint(0, 2)), rng.randint(1, maxd)))
            cur += maxd + rng.randint(1, maxd)
            if cur > maxs:
                cur = rng.randint(0, maxs)
    elif mode == "long":
        m = 1
        jobs = [(rng.randint(0, maxs), rng.randint(maxd // 2, maxd)) for _ in range(n)]
    elif mode == "exact":
        cur = 0
        while len(jobs) < n:
            d = rng.randint(1, maxd)
            jobs.extend([(min(maxs, cur), d)] * min(m, n - len(jobs)))
            cur += d
    elif mode == "sync":
        cur = 0
        while len(jobs) < n:
            d = rng.randint(2, maxd)
            jobs.extend([(min(maxs, cur), d)] * min(2 * m, n - len(jobs)))
            cur += d + rng.randint(d, 2 * d)
            jobs.append((min(maxs, cur - 1), 1)) if len(jobs) < n else None
    else:
        jobs = [(rng.randint(0, maxs), rng.randint(1, maxd)) for _ in range(n)]
    rng.shuffle(jobs)
    lines.append(f"{n} {m}")
    for s, d in jobs:
        lines.append(f"{s} {d}")
print("\n".join(lines))
