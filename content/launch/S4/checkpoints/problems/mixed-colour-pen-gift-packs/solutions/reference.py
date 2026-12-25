import sys


def most_packs(k, stock):
    # Return the largest number of packs.
    low, high = 0, sum(stock) // k
    while low < high:
        mid = (low + high + 1) // 2
        used = [min(s, mid) for s in stock]
        usable = sum(used)
        if usable >= mid * k:  # viz: try
            low = mid
        else:
            high = mid - 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(most_packs(data[1], data[2:]))


main()
