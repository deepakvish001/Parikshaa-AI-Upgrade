import sys


def key_board(n, q, kind, room):
    # Return (the hook of every return in order, the number of keys on a wrong hook).
    where = list(range(n + 1))
    empty = []
    hung = []
    for i in range(q):
        x = room[i]
        if kind[i] == 1:
            heapq.heappush(empty, where[x])
            where[x] = 0  # viz: take
        else:
            where[x] = heapq.heappop(empty)
            hung.append(where[x])  # viz: hang
    wrong = sum(1 for x in range(1, n + 1) if where[x] not in (0, x))
    return hung, wrong


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    hung, wrong = key_board(n, q, data[2::2], data[3::2])
    print("\n".join(map(str, hung + [wrong])))


import heapq

main()
