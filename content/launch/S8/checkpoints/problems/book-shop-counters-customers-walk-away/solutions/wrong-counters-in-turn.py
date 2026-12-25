import sys
import heapq


def billing(k, p, customers):
    # customers is a list of (arrive, need). Return (billed, minute the last bill ends).
    free = [0] * k
    served = end = 0
    for arrive, need in customers:
        start = max(arrive, free[served % k])
        if start - arrive <= p:  # viz: customer
            free[served % k] = start + need
            served += 1
            end = max(end, start + need)
    return served, end


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, p = data[:3]
    customers = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    print(*billing(k, p, customers))


main()
