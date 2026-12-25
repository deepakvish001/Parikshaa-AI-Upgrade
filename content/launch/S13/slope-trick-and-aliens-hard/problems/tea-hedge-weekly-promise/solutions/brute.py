import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, step = data[:2]
    height, promise = data[2:n + 2], data[n + 2:]
    first = 0
    last = max(height + promise) + n * step
    inf = 10**15
    total = 0
    for week in range(n):
        cost = [0] * (last - first + 1)
        for i in range(n):
            new = []
            for x in range(first, last + 1):
                if i == week and x != promise[i]:
                    new.append(inf)
                    continue
                at = x - first
                new.append(min(cost[max(0, at - step):at + 1]) + abs(x - height[i]))
            cost = new
        total += min(cost)
    print(total)


main()
