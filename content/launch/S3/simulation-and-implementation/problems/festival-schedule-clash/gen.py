# Args: seed n hmax mode. Prints one input: n, then n lines "h HH:MM HH:MM" with halls 1..hmax.
#   mode - "rand": any start and any end (about half of them cross midnight);
#          "short": events of 1 to 60 minutes; "night": events around midnight, most crossing it;
#          "touch": events that start exactly where another ends, or 1 minute later;
#          "full": a mix with whole-day events (00:00-23:59 or end = start - 1)
import random
import sys

args = sys.stdin.readline().split()
seed, n, hmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3]
rng = random.Random(seed)
assert 1 <= n <= 50000 and 1 <= hmax <= 1000 and mode in ("rand", "short", "night", "touch", "full")
DAY = 1440


def clock(m):
    return "%02d:%02d" % (m // 60, m % 60)


lines = [str(n)]
prev_end = {}
for _ in range(n):
    h = rng.randint(1, hmax)
    if mode == "rand":
        s, e = rng.randrange(DAY), rng.randrange(DAY)
    elif mode == "short":
        s = rng.randrange(DAY)
        e = (s + rng.randint(0, 59)) % DAY
    elif mode == "night":
        s = rng.randint(DAY - 120, DAY - 1)
        e = rng.randint(0, 120) if rng.random() < 0.8 else rng.randint(s, DAY - 1)
    elif mode == "touch":
        base = prev_end.get(h, rng.randrange(DAY))
        s = (base + rng.choice((0, 0, 1))) % DAY
        e = (s + rng.randint(0, 30)) % DAY
        prev_end[h] = e
    else:
        r = rng.random()
        if r < 0.2:
            s, e = 0, DAY - 1
        elif r < 0.4:
            s = rng.randrange(DAY)
            e = (s - 1) % DAY
        else:
            s, e = rng.randrange(DAY), rng.randrange(DAY)
    lines.append(f"{h} {clock(s)} {clock(e)}")
sys.stdout.write("\n".join(lines) + "\n")
