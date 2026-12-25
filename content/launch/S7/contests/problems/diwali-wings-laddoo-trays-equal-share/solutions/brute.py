import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    totals = [0]
    for i in range(n):
        a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        totals = [t + a for t in totals] + [t + b for t in totals]
    good = [t for t in totals if t % k == 0]
    print(min(good) if good else -1)


main()
