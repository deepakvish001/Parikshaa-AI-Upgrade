import sys
import heapq


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, lo, hi = data[:4]
    a = data[4:4 + n]
    b = data[4 + n:4 + 2 * n]
    worst = []
    for i in range(n):
        for j in range(i + lo, min(n, i + hi + 1)):
            price = a[i] + b[j]
            if len(worst) < K:
                heapq.heappush(worst, -price)
            elif -worst[0] > price:
                heapq.heapreplace(worst, -price)
    print(*(sorted(-x for x in worst) or [-1]))


main()
