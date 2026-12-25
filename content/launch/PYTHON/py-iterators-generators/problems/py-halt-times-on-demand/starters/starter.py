import sys


def halt_times(start, gaps):
    # TODO: your code here (use yield)
    yield 0


def radio(values):
    for g in values:
        print("radio", g)
        yield g


def main():
    data = sys.stdin.read().split()
    start, n, q = int(data[0]), int(data[1]), int(data[2])
    gaps = radio([int(x) for x in data[3:3 + n]])
    times = halt_times(start, gaps)
    for _ in range(q):
        value = next(times, None)
        print("over" if value is None else value)


main()
