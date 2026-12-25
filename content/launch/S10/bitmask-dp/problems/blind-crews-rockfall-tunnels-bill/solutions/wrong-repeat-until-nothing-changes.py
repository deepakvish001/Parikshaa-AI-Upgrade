import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    at = 2
    crews = []
    for _ in range(m):
        fee, s = data[at], data[at + 1]
        crews.append((fee, data[at + 2: at + 2 + s]))
        at += 2 + s
    if len({t for _, tunnels in crews for t in tunnels}) < n:
        print(-1)
        return
    value = [0.0] * (1 << n)
    change = 1.0
    while change > 1e-10:
        change = 0.0
        for mask in range((1 << n) - 1):
            best = None
            for fee, tunnels in crews:
                total = 0.0
                for t in tunnels:
                    total += value[mask | (1 << (t - 1))]
                new = fee + total / len(tunnels)
                if best is None or new < best:
                    best = new
            change = max(change, abs(best - value[mask]) / max(1.0, best))
            value[mask] = best
    print("%.9f" % value[0])


main()
