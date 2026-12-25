import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    values = [int(x) for x in data[2:2 + n]]
    for _ in range(k):
        i = values.index(min(values))
        values[i] = -values[i]
    print(sum(values))


main()
