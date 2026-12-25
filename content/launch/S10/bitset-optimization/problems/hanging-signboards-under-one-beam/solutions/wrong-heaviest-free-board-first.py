import sys


def heaviest_load(c, p, w):
    n = len(p)
    under = [[] for _ in range(n + 1)]
    for i in range(n):
        under[p[i]].append(i + 1)
    order, todo = [], under[0][::-1]
    while todo:
        board = todo.pop()
        order.append(board)
        todo.extend(under[board][::-1])
    size = [1] * (n + 1)
    for board in range(n, 0, -1):
        size[p[board - 1]] += size[board]
    import heapq
    heap = [(-w[b - 1], b) for b in under[0]]
    heapq.heapify(heap)
    total = 0
    while heap:
        _, b = heapq.heappop(heap)
        if total + w[b - 1] <= c:
            total += w[b - 1]
            for child in under[b]:
                heapq.heappush(heap, (-w[child - 1], child))
    return total
    mask = (1 << (c + 1)) - 1
    reach = [0] * (n + 1)
    reach[0] = 1
    for place, board in enumerate(order):
        totals = reach[place]
        reach[place] = 0
        reach[place + 1] |= (totals << w[board - 1]) & mask  # viz: board
        reach[place + size[board]] |= totals
    return reach[n].bit_length() - 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    print(heaviest_load(c, data[2:2 + 2 * n:2], data[3:3 + 2 * n:2]))


main()
