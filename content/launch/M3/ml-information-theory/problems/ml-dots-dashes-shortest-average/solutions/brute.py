import sys
import math


def shortest_words(counts):
    n = len(counts)
    total = sum(counts)
    order = sorted(range(n), key=lambda i: -counts[i])
    deepest = max(1, n - 1)
    best = [None, None]

    def go(at, low, room, cost, chosen):
        # room: free places at the deepest level
        if best[0] is not None and cost >= best[0]:
            return
        if at == n:
            best[0], best[1] = cost, list(chosen)
            return
        for l in range(low, deepest + 1):
            need = 2 ** (deepest - l)
            if need <= room:
                go(at + 1, l, room - need, cost + l * counts[order[at]], chosen + [l])

    go(0, 1, 2 ** deepest, 0, [])
    lengths = [0] * n
    for place, i in enumerate(order):
        lengths[i] = best[1][place]
    floor = 0.0
    up = 0
    for c in counts:
        floor += c / total * (math.log(total) - math.log(c)) / math.log(2)
        l = 1
        while c * 2 ** l < total:
            l += 1
        up += c * l
    return lengths, best[0] / total, floor, up / total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        counts = [int(x) for x in data[at + 1:at + 1 + n]]
        at += 1 + n
        lengths, average, floor, rounded = shortest_words(counts)
        print(*lengths)
        print("%.9f %.9f %.9f" % (average, floor, rounded))


main()
