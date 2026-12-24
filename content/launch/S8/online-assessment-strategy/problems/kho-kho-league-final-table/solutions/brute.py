import sys


def main():
    data = sys.stdin.read().split()
    games = [data[i:i + 4] for i in range(1, len(data), 4)]
    names = set()
    for a, x, b, y in games:
        names.update([a, b])
    rows = []
    for name in names:
        points = diff = 0
        for a, x, b, y in games:
            if name == a:
                mine, other = int(x), int(y)
            elif name == b:
                mine, other = int(y), int(x)
            else:
                continue
            diff += mine - other
            points += 3 if mine > other else (1 if mine == other else 0)
        rows.append((-points, -diff, name))
    while rows:
        best = min(rows)
        rows.remove(best)
        print(best[2], -best[0], -best[1])


main()
