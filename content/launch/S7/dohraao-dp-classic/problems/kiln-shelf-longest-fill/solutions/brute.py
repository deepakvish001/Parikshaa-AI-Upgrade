import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    totals = [0]
    for w in data[2:]:
        totals += [t + w for t in totals]
    print(max(t for t in totals if t <= L))


main()
