import sys
import heapq

LOST = []
FIRST = []
MANY = []
WEIGHT = []
STATE = [0, 0, 0]


def ask(x, y):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    if LOST[x] is None and LOST[y] is None:
        if WEIGHT[x] != WEIGHT[y]:
            winner = x if WEIGHT[x] > WEIGHT[y] else y
        else:
            winner = max(x, y) if STATE[2] else min(x, y)
        WEIGHT[winner] += WEIGHT[x + y - winner]
    elif LOST[x] is None or LOST[y] is None:
        winner = x if LOST[x] is None else y
    else:
        winner = x if LOST[x] > LOST[y] else y
    loser = x + y - winner
    if LOST[loser] is None:
        LOST[loser] = STATE[0]
    if FIRST[loser] == 0:
        FIRST[loser] = winner
    elif FIRST[loser] != winner:
        MANY[loser] = True
    return winner


def top_two(n, c):
    victims = [[] for _ in range(n + 1)]
    at = n + 1
    for i in range(1, n + 1):
        victims[i] = list(range(at, at + c[i]))
        at += c[i]
    heap = [(c[i], i) for i in range(1, n + 1)]
    heapq.heapify(heap)
    while len(heap) > 1:
        low, x = min(heap, key=lambda p: (p[0], p[1]))
        heap.remove((low, x))
        high, y = min(heap, key=lambda p: (p[0], p[1]))
        heap.remove((high, y))
        winner = ask(x, y)
        victims[winner].append(x + y - winner)
        heap.append((max(low, high) + 1, winner))  # viz: merge
    champion = heap[0][1]
    second = victims[champion][0]
    for other in victims[champion][1:]:
        second = ask(second, other)  # viz: playoff
    return champion, second


def proved(a, b):
    total = len(LOST) - 1
    if a < 1 or a > total or b < 1 or b > total or a == b:
        return False
    if sum(1 for x in range(1, total + 1) if LOST[x] is None) != 1 or LOST[a] is not None:
        return False
    open_ones = [x for x in range(1, total + 1) if FIRST[x] == a and not MANY[x]]
    return open_ones == [b]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    STATE[2] = int(data[1])
    c = [0] + [int(x) for x in data[2:2 + n]]
    total = n + sum(c)
    LOST.extend([None] * (total + 1))
    FIRST.extend([0] * (total + 1))
    MANY.extend([False] * (total + 1))
    WEIGHT.extend([1] * (total + 1))
    at = n + 1
    for i in range(1, n + 1):
        WEIGHT[i] = 1 << c[i]
        for x in range(at, at + c[i]):
            FIRST[x] = i
            LOST[x] = -x if STATE[2] else x - total - 1
        at += c[i]
    height = (sum(1 << c[i] for i in range(1, n + 1)) - 1).bit_length()
    STATE[1] = n - 1 + height - 1
    best, second = top_two(n, c)
    print("proved" if proved(best, second) else "not proved")


main()
