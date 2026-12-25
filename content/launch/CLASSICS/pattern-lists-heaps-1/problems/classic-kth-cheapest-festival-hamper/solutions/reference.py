import sys
import heapq


def kth_hamper(prices, k):
    # prices: r sorted rows of equal length. Return the k-th smallest total, one value from every row.
    totals = [0]
    for row in prices:
        heap = [(total + row[0], i, 0) for i, total in enumerate(totals)]
        merged = []
        while heap and len(merged) < k:
            value, i, j = heapq.heappop(heap)
            merged.append(value)  # viz: keep
            if j + 1 < len(row):
                heapq.heappush(heap, (totals[i] + row[j + 1], i, j + 1))
        totals = merged
    return totals[k - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[:3]
    prices = [data[3 + i * c:3 + (i + 1) * c] for i in range(r)]
    print(kth_hamper(prices, k))


main()
