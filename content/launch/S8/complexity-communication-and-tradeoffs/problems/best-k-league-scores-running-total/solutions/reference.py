import sys
from heapq import heappush, heapreplace


def best_totals(scores, k):
    heap = []
    total = 0
    out = []
    for score in scores:
        if len(heap) < k:
            heappush(heap, score)
            total += score
        elif score > heap[0]:
            total += score - heapreplace(heap, score)
        out.append(total)  # viz: rate
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*best_totals(data[2:], data[1]))


main()
