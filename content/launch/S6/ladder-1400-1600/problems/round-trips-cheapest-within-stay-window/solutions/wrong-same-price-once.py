import sys


def cheapest_trips(K, lo, hi, a, b):
    n = len(a)
    table = [list(range(n))]
    half = 1
    while 2 * half <= n:
        last = table[-1]
        table.append([x if b[x] <= b[y] else y for x, y in zip(last, last[half:])])
        half *= 2

    def cheapest(left, right):
        level = (right - left + 1).bit_length() - 1
        x, y = table[level][left], table[level][right - (1 << level) + 1]
        return x if b[x] <= b[y] else y

    heap = []

    def offer(i, left, right):
        if left <= right:
            j = cheapest(left, right)
            heap_push(heap, (a[i] + b[j], i, j, left, right))

    for i in range(n):
        offer(i, i + lo, min(n - 1, i + hi))
    prices = []
    while heap and len(prices) < K:
        price, i, j, left, right = heap_pop(heap)
        if not prices or prices[-1] != price:
            prices.append(price)
        offer(i, left, j - 1)
        offer(i, j + 1, right)
    return prices or [-1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, lo, hi = data[:4]
    print(*cheapest_trips(K, lo, hi, data[4:4 + n], data[4 + n:4 + 2 * n]))


from heapq import heappop as heap_pop, heappush as heap_push

main()
