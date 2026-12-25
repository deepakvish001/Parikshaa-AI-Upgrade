import sys


def min_cash(queues):
    # queues[i] is the list of (c, r) orders of counter i. Return the smallest starting amount.
    blocks = []
    for orders in queues:
        stack = []
        for at in range(len(orders)):
            c, r = orders[at]
            need, net = c, r - c
            key = (0, need) if net >= 0 else (1, -(need + net))
            while False:
                _, first_need, first_net = stack.pop()
                need = max(first_need, need - first_net)  # viz: glue
                net += first_net
                key = (0, need) if net >= 0 else (1, -(need + net))
            stack.append((key, need, net))
        blocks.extend(stack)
    import heapq
    lists = []
    at = 0
    for orders in queues:
        lists.append(blocks[at:at + len(orders)])
        at += len(orders)
    heap = [(own[0][0], i, 0) for i, own in enumerate(lists)]
    heapq.heapify(heap)
    start = 0
    change = 0
    while heap:
        _, i, j = heapq.heappop(heap)
        _, need, net = lists[i][j]
        start = max(start, need - change)
        change += net
        if j + 1 < len(lists[i]):
            heapq.heappush(heap, (lists[i][j + 1][0], i, j + 1))
    return start


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    at = 1
    queues = []
    for _ in range(data[0]):
        end = at + 1 + 2 * data[at]
        queues.append(list(zip(data[at + 1:end:2], data[at + 2:end:2])))
        at = end
    print(min_cash(queues))


main()
