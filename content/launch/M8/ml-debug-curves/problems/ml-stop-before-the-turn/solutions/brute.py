import sys


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, patience, gain = int(next(data)), int(next(data)), float(next(data))
        train = [float(next(data)) for _ in range(n)]
        val = [float(next(data)) for _ in range(n)]
        kept = 0
        while True:
            window = range(kept + 1, min(n, kept + patience + 1))
            better = [e for e in window if val[kept] - val[e] > gain]
            if not better:
                break
            kept = better[0]
        stop = min(n, kept + 1 + patience)
        print("%d %d %.8f" % (kept + 1, stop, val[kept] - train[kept]))


main()
