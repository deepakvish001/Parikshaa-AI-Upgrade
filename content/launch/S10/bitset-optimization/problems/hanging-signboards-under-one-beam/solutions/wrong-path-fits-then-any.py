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
    path = [0] * (n + 1)
    any_set = 1
    for b in range(1, n + 1):
        path[b] = path[p[b - 1]] + w[b - 1]
        if path[b] <= c:
            any_set = (any_set | any_set << w[b - 1]) & ((1 << (c + 1)) - 1)
    return any_set.bit_length() - 1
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
