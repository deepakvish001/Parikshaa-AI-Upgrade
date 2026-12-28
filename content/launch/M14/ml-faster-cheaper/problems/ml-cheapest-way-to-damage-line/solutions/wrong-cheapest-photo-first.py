import sys
import numpy as np


def cheapest_search(cost):
    n = len(cost)
    bill = np.zeros((n + 1, n + 1), dtype=np.int64)
    flip = np.zeros((n + 1, n + 1), dtype=np.int64)
    for a in range(n - 1, -1, -1):
        for b in range(a + 1, n + 1):
            total = cost[a:b] + np.maximum(bill[a, a:b], flip[b, a + 1:b + 1])
            low = total[np.argmin(cost[a:b])]
            bill[a, b] = low
            flip[b, a] = low
    whole = cost + np.maximum(bill[0, :n], flip[n, 1:])
    first = int(np.argmin(cost))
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
