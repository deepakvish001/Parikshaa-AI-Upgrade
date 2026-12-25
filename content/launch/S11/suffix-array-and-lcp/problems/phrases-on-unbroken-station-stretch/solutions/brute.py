import sys


def main():
    data = sys.stdin.read().split()
    where = {}
    for station, log in enumerate(data[1:]):
        for i in range(len(log)):
            for j in range(i + 1, len(log) + 1):
                where.setdefault(log[i:j], set()).add(station)
    print(sum(1 for got in where.values() if len(got) >= 2 and max(got) - min(got) + 1 == len(got)))


main()
