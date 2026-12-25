import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    count, price = data[1:n + 1], data[n + 1:]
    level = 10**10
    lost = 0
    for c, p in sorted(zip(count, price), reverse=True):
        level = max(0, min(level - 1, c))
        lost += (c - level) * p
    print(lost)


main()
