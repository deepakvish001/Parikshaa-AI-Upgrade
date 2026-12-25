import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, target = data[:3]
    good = 0
    for mask in range(1 << n):
        weight = fare = 0
        for i in range(n):
            if mask >> i & 1:
                weight += data[3 + 2 * i]
                fare += data[4 + 2 * i]
        if weight <= limit and fare >= target:
            good += 1
    print(good)


main()
