import sys


def main():
    data = sys.stdin.read().split()
    n, close = int(data[0]), int(data[1])
    rows = [(data[2 + 3 * i], int(data[3 + 3 * i]), int(data[4 + 3 * i])) for i in range(n)]
    best = (0, 0)
    for who in sorted(set(r[2] for r in rows)):
        start, total = None, 0
        for kind, t, member in rows:
            if member != who:
                continue
            if kind == "I" and start is None:
                start = t
            elif kind == "O" and start is not None:
                total += t - start
                start = None
        if start is not None:
            total += close - start
        if total > best[1]:
            best = (who, total)
    print(*best)


main()
