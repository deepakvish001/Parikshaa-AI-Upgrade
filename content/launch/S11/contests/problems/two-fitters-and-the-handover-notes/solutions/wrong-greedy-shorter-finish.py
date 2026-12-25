import sys


def main():
    data = sys.stdin.read().split()
    s = int(data[1])
    total = [0, 0]
    last = None
    for i in range(int(data[0])):
        cost = [int(data[2 + 2 * i + w]) + (s if last is not None and last != w else 0) for w in (0, 1)]
        w = 0 if total[0] + cost[0] <= total[1] + cost[1] else 1
        total[w] += cost[w]
        last = w
    print(max(total))


main()
