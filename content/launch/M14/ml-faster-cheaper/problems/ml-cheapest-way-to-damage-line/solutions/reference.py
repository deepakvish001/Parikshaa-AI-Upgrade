import sys
import numpy as np


def cheapest_search(cost):
    n = len(cost)
    bill = np.zeros((n + 1, n + 1), dtype=np.int64)
    flip = np.zeros((n + 1, n + 1), dtype=np.int64)
    for a in range(n - 1, -1, -1):
        left, price = bill[a, a:], cost[a:]
        for b in range(a + 1, n + 1):
            total = np.maximum(left[:b - a], flip[b, a + 1:b + 1])
            total += price[:b - a]
            bill[a, b] = flip[b, a] = np.minimum.reduce(total)
    whole = cost + np.maximum(bill[0, :n], flip[n, 1:])
    first = int(np.argmin(whole))
    return int(whole[first]), first


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        bill, first = cheapest_search(data[at + 1:at + 1 + n])
        at += 1 + n
        print("%d %d" % (bill, first))


main()
