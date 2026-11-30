# Args: seed n [mode]. Prints one test with n visitors, each "s e" with 0 <= s <= e <= 23.
# Modes: rand (default: any s, any e >= s), short (stays of 1 or 2 hours), middle (only hours 4..19, so the
#        early and late hours are empty), tie (the first 12 hours are copied 12 hours later, so the busiest
#        count is tied; an odd n adds one all-day visitor), allday (every visitor stays 0..23), gaps (only a few chosen hours are ever visited).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
vis = []
if mode == "tie":
    half = []
    for _ in range(n // 2):
        s = rng.randint(0, 11)
        half.append((s, rng.randint(s, min(11, s + 3))))
    vis = half + [(s + 12, e + 12) for s, e in half]
    if n % 2:
        vis.append((0, 23))  # one all-day visitor adds 1 to every hour and keeps the tie
    rng.shuffle(vis)
elif mode == "gaps":
    hours = sorted(rng.sample(range(24), 5))
    for _ in range(n):
        h = rng.choice(hours)
        vis.append((h, h))
else:
    for _ in range(n):
        if mode == "allday":
            s, e = 0, 23
        elif mode == "short":
            s = rng.randint(0, 23)
            e = min(23, s + rng.randint(0, 1))
        elif mode == "middle":
            s = rng.randint(4, 19)
            e = rng.randint(s, 19)
        else:
            s = rng.randint(0, 23)
            e = rng.randint(s, 23)
        vis.append((s, e))
print(len(vis))
for s, e in vis:
    print(s, e)
