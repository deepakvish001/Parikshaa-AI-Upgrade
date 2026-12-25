import sys


def delivered_letters(n, to):
    # to[i] for i = 1..n. Return (delivered, most_forwards).
    back = [[] for _ in range(n + 1)]
    for i in range(1, n + 1):
        back[to[i]].append(i)
    order = back[0][:]
    forwards = [0] * (n + 1)
    head = 0
    while head < len(order):
        office = order[head]
        head += 1
        for before in back[office]:
            forwards[before] = forwards[office] + 1  # viz: back
            order.append(before)
    return len(order) - len(back[0]), max(forwards)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*delivered_letters(n, [0] + data[1:]))


main()
