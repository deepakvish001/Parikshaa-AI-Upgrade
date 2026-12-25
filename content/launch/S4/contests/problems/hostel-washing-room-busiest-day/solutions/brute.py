import sys


def main():
    data = sys.stdin.read().split()
    n, days = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    best_day, best = 0, -1
    for day in range(1, days + 1):
        here = sum(1 for v in a if day % v == 0)
        if here > best:
            best_day, best = day, here
    print(best_day, best)


main()
