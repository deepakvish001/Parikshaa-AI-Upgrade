import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:]
    for start in range(n - k + 1):
        order = sorted(a[start:start + k])
        steps = [y - x for x, y in zip(order, order[1:])]
        print(min(steps), steps.count(min(steps)))


main()
