import sys


def main():
    data = sys.stdin.read().split()
    days, n = int(data[0]), int(data[1])
    lo = [int(x) for x in data[2:2 + days]]
    hi = [int(x) for x in data[2 + days:2 + 2 * days]]
    rest = [int(x) for x in data[2 + 2 * days:]]
    load = [0] * days
    total = 0
    for v, l, r in sorted(((rest[3 * j + 2], rest[3 * j], rest[3 * j + 1]) for j in range(n)), reverse=True):
        span = range(l - 1, r)
        if all(load[d] < hi[d] for d in span) and (v > 0 or any(load[d] < lo[d] for d in span)):
            total += v
            for d in span:
                load[d] += 1
    print(total if all(load[d] >= lo[d] for d in range(days)) else "IMPOSSIBLE")


main()
