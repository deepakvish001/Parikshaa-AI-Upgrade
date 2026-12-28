import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, d, cut, percent = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        var = [float(x) for x in data[at:at + d]]
        at += d
        runs = []
        for _ in range(r):
            total, spread, seen = 0.0, 0.0, []
            for v, g in zip(var, data[at:at + d]):
                total += float(g)
                spread += v
                seen.append(abs(total) / math.sqrt(spread))
            at += d
            runs.append(seen)
        ever = sum(1 for seen in runs if any(z > cut for z in seen))
        last = sum(1 for seen in runs if seen[-1] > cut)
        best = None
        for c in [0.0] + [z for seen in runs for z in seen]:
            if best is None or c < best:
                alarms = sum(1 for seen in runs if any(z > c for z in seen))
                if 100 * alarms <= percent * r:
                    best = c
        print("%.9f %.9f %.9f" % (ever / r, last / r, best))


main()
