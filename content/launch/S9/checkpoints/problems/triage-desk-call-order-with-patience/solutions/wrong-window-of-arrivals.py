import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    u = data[2:2 + n]
    waiting = list(range(min(n, k + 1)))
    nxt = len(waiting)
    order = []
    import heapq

    heap = [(-u[i], i) for i in waiting]
    heapq.heapify(heap)
    while heap:
        who = heapq.heappop(heap)[1]
        order.append(who + 1)
        if nxt < n:
            heapq.heappush(heap, (-u[nxt], nxt))
            nxt += 1
    print(*order)


main()
