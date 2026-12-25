import sys
import itertools


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    runs = data[1:]
    best = None
    for keep in itertools.combinations(range(3 * n), 2 * n):
        early = sum(runs[i] for i in keep[:n])
        late = sum(runs[i] for i in keep[n:])
        if best is None or early - late < best:
            best = early - late
    print(best)


main()
