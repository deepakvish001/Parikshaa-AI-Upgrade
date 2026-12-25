import sys
import heapq


def refund_wait(price, c):
    # Return a list: the wait of every day, 0 if no refund ever comes.
    wait = [0] * len(price)
    heap = []
    for day, p in enumerate(price):
        while heap and -heap[0][0] >= p + c:
            old = heapq.heappop(heap)[1]
            wait[old] = day - old  # viz: pay
        heapq.heappush(heap, (-p, day))  # viz: join
    return wait


def main():
    data = sys.stdin.read().split()
    n, c = int(data[0]), int(data[1])
    price = [int(x) for x in data[2:]]
    print(*refund_wait(price, c))


main()
