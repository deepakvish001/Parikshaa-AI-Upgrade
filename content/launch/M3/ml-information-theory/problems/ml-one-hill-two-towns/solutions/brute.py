import sys
import math


def fit_hill(people, centre, spread, m, s):
    total = sum(people)
    # the crowd as many weighted places, 9 spreads to each side of every town
    crowd = []
    for g, c, r in zip(people, centre, spread):
        zs = [-9 + i / 20 for i in range(361)]
        ws = [math.exp(-z * z / 2) for z in zs]
        crowd += [(c + r * z, g / total * w / sum(ws)) for z, w in zip(zs, ws)]

    def zero(slope, lo, hi):
        for _ in range(60):
            mid = (lo + hi) / 2
            if slope(mid) < 0:
                lo = mid
            else:
                hi = mid
        return (lo + hi) / 2

    best_m = zero(lambda u: sum(w * (u - x) for x, w in crowd), -1000.0, 1000.0)
    best_s = zero(lambda u: sum(w * (1 / u - (x - best_m) ** 2 / u ** 3) for x, w in crowd), 0.01, 1000.0)

    zs = [-6 + i / 100 for i in range(1201)]
    ws = [math.exp(-z * z / 2) for z in zs]
    whole = sum(ws)
    gaps = []
    for mj, sj in zip(m, s):
        gap = 0.0
        for z, w in zip(zs, ws):
            x = mj + sj * z
            parts = [math.log(g / total) - math.log(r) - ((x - c) / r) ** 2 / 2 for g, c, r in zip(people, centre, spread)]
            top = max(parts)
            log_p = top + math.log(sum(math.exp(v - top) for v in parts))
            gap += w / whole * (-math.log(sj) - z * z / 2 - log_p)
        gaps.append(gap)
    low = min(gaps)
    j = next(i for i, v in enumerate(gaps) if v <= low + 1e-9)
    return best_m, best_s, j, gaps[j]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, c = int(data[at]), int(data[at + 1])
        at += 2
        towns = [[float(x) for x in data[at + 3 * i:at + 3 * i + 3]] for i in range(k)]
        at += 3 * k
        ready = [[float(x) for x in data[at + 2 * i:at + 2 * i + 2]] for i in range(c)]
        at += 2 * c
        got = fit_hill([x[0] for x in towns], [x[1] for x in towns], [x[2] for x in towns], [x[0] for x in ready], [x[1] for x in ready])
        print("%.9f %.9f %d %.9f" % got)


main()
