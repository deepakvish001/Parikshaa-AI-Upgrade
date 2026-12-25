import sys


def walk(rest):
    if not rest:
        yield 0
        return
    first = rest[0]
    for i in range(1, len(rest)):
        others = rest[1:i] + rest[i + 1:]
        for worst in walk(others):
            yield max(worst, first + rest[i])


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    best, ways = None, 0
    for worst in walk([int(x) for x in data[1:n + 1]]):
        if best is None or worst < best:
            best, ways = worst, 1
        elif worst == best:
            ways += 1
    print(ways % 998244353)


main()
