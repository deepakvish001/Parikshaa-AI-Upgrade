import sys


def smallest_limit(n, k, grain):
    # grain[i] is the sack of house i. Return the smallest possible heaviest sack.
    low, high = min(grain), max(grain)
    while low < high:
        mid = (low + high) // 2
        taken = 0
        i = 0
        while i < n:
            if grain[i] <= mid:
                taken += 1
                i += 2
            else:
                i += 1
        if taken >= k:  # viz: probe
            high = mid
        else:
            low = mid + 1
    return sorted(grain)[k - 1]


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    grain = [int(x) for x in data[2:]]
    print(smallest_limit(n, k, grain))


main()
