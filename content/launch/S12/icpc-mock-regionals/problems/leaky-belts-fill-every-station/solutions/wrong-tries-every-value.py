import sys


def best_stock(a, w):
    # w[i] is the belt between a[i] and a[i + 1]
    n = len(a)

    def possible(T):
        carry = 0
        for i in range(n - 1):
            have = a[i] + carry - T
            if have >= 0:
                carry = have - w[i] if have > w[i] else 0
            else:
                carry = have - w[i]
        return a[n - 1] + carry >= T

    for T in range(max(a), -1, -1):
        if possible(T):
            return T
    low, high = 0, 0
    while low < high:
        mid = (low + high + 1) // 2  # viz: try
        if possible(mid):
            low = mid
        else:
            high = mid - 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_stock(data[1:n + 1], data[n + 1:2 * n]))


main()
