import sys


def cheapest_boat(fee, k):
    n = len(fee)
    big = 10**12
    even = [0] + [big] * n
    odd = [big] * (n + 1)
    for i in range(1, n + 1):
        low = max(0, i - k)
        even[i] = min(odd[low:i]) + fee[i - 1]
        odd[i] = min(even[low:i]) + fee[i - 1]  # viz: ghat
    return -1 if even[n] >= big else even[n]


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(cheapest_boat([int(x) for x in data[2:]], k))


main()
