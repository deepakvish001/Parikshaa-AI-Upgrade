# Args: seed t mode. Prints one test: t, then t lines "HH:MM d".
# Modes:
#   small - d from -3000 to 3000 (the brute ticks the clock, so d stays small)
#   neg   - d negative and larger than the time of day, so now + d < 0
#   huge  - d with 16 to 19 digits, either sign, up to 10^18 in size
#   edge  - the times 00:00 and 23:59 with d = 0, 1, -1, 10^18 or -10^18
#   days  - d a multiple of 1440 plus or minus a few minutes
#   early - answers in the early morning, so the hour needs a leading zero
#   mix   - any of the above
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
LIM = 10 ** 18


def huge():
    k = rng.randint(16, 18)
    x = rng.randint(10 ** (k - 1), 10 ** k - 1) if k < 19 else LIM
    if rng.random() < 0.05:
        x = LIM
    return x if rng.random() < 0.5 else -x


def one(m):
    now = rng.randint(0, 1439)
    if m == "small":
        d = rng.randint(-3000, 3000)
    elif m == "neg":
        d = -rng.randint(now + 1, now + rng.choice([60, 1440, 10 ** 6, 10 ** 12, LIM - now]))
        d = max(d, -LIM)
    elif m == "huge":
        d = huge()
    elif m == "edge":
        now = rng.choice([0, 1439])
        d = rng.choice([0, 1, -1, LIM, -LIM, 1440, -1440])
    elif m == "days":
        d = rng.randint(-10 ** 9, 10 ** 9) * 1440 + rng.randint(-3, 3)
    elif m == "early":
        target = rng.randint(0, 9 * 60 + 59)
        d = target - now + 1440 * rng.randint(-10 ** 6, 10 ** 6)
    else:
        return one(rng.choice(["small", "neg", "huge", "edge", "days", "early"]))
    return now, d


lines = [str(t)]
for _ in range(t):
    now, d = one(mode)
    lines.append(f"{now // 60:02d}:{now % 60:02d} {d}")
print("\n".join(lines))
