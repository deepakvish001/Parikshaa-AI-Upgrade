# Args: seed t n maxp maxd [mode]. Prints one test file with t students.
# n = 0 picks a random n in 1..7 per student. Hours are in 1..maxp, due hours in 1..maxd.
# Modes: random (default),
#        tight (due hours near the running total of a random order: the answer is small but not 0),
#        early (every due hour is generous: the answer is 0),
#        trap (long files due early, short files due late: shortest-first fails),
#        slack (a long file with little slack next to a short file due earlier: least-slack-first fails).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxp, maxd = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 7)
    fs = []
    if mode == "tight":
        run = 0
        for _ in range(n):
            p = rng.randint(1, maxp)
            run += p
            fs.append((p, max(1, min(maxd, run - rng.randint(0, maxp)))))
    elif mode == "early":
        total = 0
        ps = [rng.randint(1, maxp) for _ in range(n)]
        total = sum(ps)
        fs = [(p, min(maxd, total + rng.randint(0, maxp))) for p in ps]
    elif mode == "trap":
        for _ in range(n):
            if rng.random() < 0.3:
                p = rng.randint(maxp // 2 + 1, maxp)
                fs.append((p, max(1, min(maxd, p + rng.randint(0, max(1, maxp // 4))))))
            else:
                fs.append((rng.randint(1, max(1, maxp // 10)), rng.randint(max(1, maxd // 2), maxd)))
    elif mode == "slack":
        while len(fs) < n:
            a = rng.randint(1, max(1, maxp // 4))
            d = rng.randint(1, maxd)
            fs.append((a, d))
            if len(fs) < n:
                fs.append((min(maxp, a + rng.randint(2, max(2, maxp // 2))), min(maxd, d + 1)))
    else:
        fs = [(rng.randint(1, maxp), rng.randint(1, maxd)) for _ in range(n)]
    rng.shuffle(fs)
    lines.append(str(n))
    for p, d in fs:
        lines.append(f"{p} {d}")
print("\n".join(lines))
