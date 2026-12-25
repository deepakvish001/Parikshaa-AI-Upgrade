import sys


def best_days(n, price, fee):
    # price[0..n-1], fee[0..n-2]. Return the 1-based selling day of each arrival day.
    rent = [0] * n
    for d in range(1, n):
        rent[d] = rent[d - 1] + fee[d - 1]
    day = [0] * n
    stack = [(0, n - 1, 0, n - 1)]
    while stack:
        lo, hi, first, last = stack.pop()
        if lo > hi:
            continue
        mid = (lo + hi) // 2
        best = None
        pick = mid
        for j in range(max(mid, first), last + 1):
            value = price[j] - rent[j - mid]
            if best is None or value > best:
                best, pick = value, j
        day[mid] = pick + 1  # viz: mid
        stack.append((mid + 1, hi, pick, last))
        stack.append((lo, mid - 1, first, pick))
    return day


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    price = [int(x) for x in data[1:n + 1]]
    fee = [int(x) for x in data[n + 1:]]
    print(*best_days(n, price, fee))


main()
