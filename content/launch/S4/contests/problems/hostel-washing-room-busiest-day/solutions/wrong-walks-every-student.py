import sys


def busiest_day(d, a):
    # Return (the earliest most crowded day, the number of students on it).
    washers = [0] * (d + 1)
    for v in a:
        for day in range(v, d + 1, v):
            washers[day] += 1
    best = max(washers)
    return washers.index(best), best


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(*busiest_day(d, a))


main()
