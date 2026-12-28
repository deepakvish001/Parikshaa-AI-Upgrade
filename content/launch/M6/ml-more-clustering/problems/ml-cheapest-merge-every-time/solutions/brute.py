import sys


def spread(rows):
    total = 0.0
    for column in zip(*rows):
        middle = sum(column) / len(column)
        total += sum((v - middle) ** 2 for v in column)
    return total


def cheapest_merges(points):
    groups = {i: [p] for i, p in enumerate(points)}
    out = []
    for new in range(len(points), 2 * len(points) - 1):
        names = sorted(groups)
        alone = {g: spread(groups[g]) for g in names}
        costs = []
        for i, a in enumerate(names):
            for b in names[i + 1:]:
                costs.append((spread(groups[a] + groups[b]) - alone[a] - alone[b], a, b))
        low = min(c[0] for c in costs)
        cost, a, b = next(c for c in costs if c[0] <= low + 1e-6)
        groups[new] = groups.pop(a) + groups.pop(b)
        out.append((a, b, max(cost, 0.0), len(groups[new])))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        points = [[int(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        for a, b, cost, size in cheapest_merges(points):
            print("%d %d %.6f %d" % (a, b, cost, size))


main()
