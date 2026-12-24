import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, a = data[0], data[1], data[2:]
    swings = []
    for i in range(n):
        low = high = a[i]
        for j in range(i, n):
            low = min(low, a[j])
            high = max(high, a[j])
            swings.append(high - low)
    swings.sort()
    print(swings[k - 1])


main()
