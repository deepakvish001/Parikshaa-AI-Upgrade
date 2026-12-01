# Args: seed n [mode]. Prints one test.
# Modes: random (arrivals anywhere in 0..2 * 10^9: mostly idle gaps), dense (arrivals in 0..2000: a long
#        queue, waits add up past 2^31), ties (priorities 1..3 and arrivals in 0..50: many equal
#        priorities and equal arrival times), gaps (bursts of jobs arriving at the same moment,
#        separated by long idle gaps), small (tiny numbers for hand checks).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
jobs = []
if mode == "dense":
    jobs = [(rng.randint(0, 2000), rng.randint(500, 1000), rng.randint(1, 100)) for _ in range(n)]
elif mode == "ties":
    jobs = [(rng.randint(0, 50), rng.randint(1, 1000), rng.randint(1, 3)) for _ in range(n)]
elif mode == "gaps":
    bursts = max(1, n // 20)
    times = sorted(rng.randint(0, 2 * 10**9) for _ in range(bursts))
    for _ in range(n):
        jobs.append((rng.choice(times), rng.randint(1, 1000), rng.randint(1, 100)))
elif mode == "small":
    jobs = [(rng.randint(0, 12), rng.randint(1, 4), rng.randint(1, 4)) for _ in range(n)]
else:
    jobs = [(rng.randint(0, 2 * 10**9), rng.randint(1, 1000), rng.randint(1, 100)) for _ in range(n)]
rng.shuffle(jobs)
print(n)
print("\n".join(f"{a} {d} {p}" for a, d, p in jobs))
