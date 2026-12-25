import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    gaps = [int(x) for x in data[2 : 2 + n]]
    best_day, best = 1, -1
    for day in range(1, d + 1):
        here = 0
        for g in gaps:
            if day % g == 0:
                here += 1
        if here > best:
            best_day, best = day, here
    print(best_day, best)


main()
