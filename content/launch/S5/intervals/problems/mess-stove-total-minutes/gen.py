# Args: seed t n maxv [mode]. Prints one test with t cases.
# n = 0 picks a random n in 1..8 for every case; otherwise every case has n jobs. Values are in 0..maxv.
# Modes: random (default), touch (chains where the next job starts exactly where the last one ended),
#        nested (long jobs with short jobs inside them, so end = r instead of max(end, r) breaks),
#        apart (jobs with real gaps between them: every job is its own burn), mixed (a bit of everything).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxv = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def rand_job(span):
    l = rng.randint(0, maxv - 1)
    r = rng.randint(l + 1, min(maxv, l + span))
    return (l, r)


def case(n, kind):
    jobs = []
    if kind == "touch":
        cur = rng.randint(0, maxv // 2)
        while len(jobs) < n:
            ln = rng.randint(1, max(1, maxv // (2 * n) + 1))
            if cur + ln > maxv:
                cur = rng.randint(0, maxv // 2)
                continue
            jobs.append((cur, cur + ln))
            cur += ln if rng.random() < 0.8 else ln + rng.randint(1, 3)
    elif kind == "nested":
        while len(jobs) < n:
            l = rng.randint(0, maxv - 2)
            r = rng.randint(l + 2, min(maxv, l + max(2, maxv // max(1, n // 4))))
            jobs.append((l, r))
            for _ in range(rng.randint(1, 3)):
                if len(jobs) >= n:
                    break
                a = rng.randint(l, r - 1)
                b = rng.randint(a + 1, r)
                jobs.append((a, b))
    elif kind == "apart":
        cuts = sorted(rng.sample(range(0, maxv + 1), 2 * n)) if 2 * n <= maxv + 1 else list(range(2 * n))
        for i in range(n):
            # sample() gives distinct values, so every job starts after the previous one ended: a real gap
            a, b = cuts[2 * i], cuts[2 * i + 1]
            jobs.append((a, b))
    else:
        span = rng.choice([3, 10, max(1, maxv // 10), maxv])
        for _ in range(n):
            jobs.append(rand_job(span))
    rng.shuffle(jobs)
    return jobs


lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 8)
    kind = mode if mode != "mixed" else rng.choice(["random", "touch", "nested", "apart"])
    jobs = case(n, kind)
    lines.append(str(len(jobs)))
    for l, r in jobs:
        lines.append(f"{l} {r}")
print("\n".join(lines))
