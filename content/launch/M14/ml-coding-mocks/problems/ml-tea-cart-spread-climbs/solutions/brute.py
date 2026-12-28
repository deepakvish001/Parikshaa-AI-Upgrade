import sys


def gap(a, b):
    return sum((p - q) ** 2 for p, q in zip(a, b))


def settle(points, start, rounds):
    places = [[float(v) for v in c] for c in start]
    spreads = []
    for _ in range(rounds):
        picks = []
        for p in points:
            gaps = [gap(p, c) for c in places]
            low = min(gaps)
            j = 0
            while gaps[j] > low + 1e-9:
                j += 1
            picks.append(j)
        for j in range(len(places)):
            mine = [p for p, a in zip(points, picks) if a == j]
            if mine:
                places[j] = [sum(col) / len(mine) for col in zip(*mine)]
        spreads.append(sum(gap(p, places[a]) for p, a in zip(points, picks)) / len(points))
    return picks, places, spreads


def main():
    rows = [[int(v) for v in r.split()] for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(rows[0][0]):
        n, k, d, rounds = rows[at]
        points = rows[at + 1:at + 1 + n]
        start = rows[at + 1 + n:at + 1 + n + k]
        at += 1 + n + k
        picks, places, spreads = settle(points, start, rounds)
        print(*picks)
        for c in places:
            print(" ".join("%.6f" % v for v in c))
        print(" ".join("%.6f" % v for v in spreads))


main()
