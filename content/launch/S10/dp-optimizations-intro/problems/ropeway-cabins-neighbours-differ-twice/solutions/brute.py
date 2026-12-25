import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    at = 1
    row = []
    for station in range(n):
        size = data[at]
        at += 1
        new = []
        for _ in range(size):
            colour, maker, cost = data[at : at + 3]
            at += 3
            if station == 0:
                new.append((cost, colour, maker))
                continue
            fits = [v for v, c, m in row if c != colour and m != maker]
            if fits:
                new.append((min(fits) + cost, colour, maker))
        row = new
    print(min(v for v, c, m in row) if row else -1)


main()
