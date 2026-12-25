import sys


def notice(records, limit):
    old = filter(lambda r: r[2] >= limit, records)
    by_name = sorted(old, key=lambda r: r[0], reverse=True)
    ranked = sorted(by_name, key=lambda r: (int(r[1]), -r[2]))
    return [r[0] for r in ranked]


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    records = [(data[i], data[i + 1], int(data[i + 2])) for i in range(2, 3 * n + 2, 3)]
    names = notice(records, limit)
    print(" ".join(names) if names else "none")


main()
