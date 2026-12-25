import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    w = data[2:]
    all_charges = []
    for left in range(n):
        low = w[left]
        for right in range(left, n):
            low = min(low, w[right])
            all_charges.append(low * (right - left + 1))
    all_charges.sort()
    print(all_charges[k - 1])


main()
