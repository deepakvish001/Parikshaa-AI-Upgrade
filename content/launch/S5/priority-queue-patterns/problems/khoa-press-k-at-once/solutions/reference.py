import heapq
import sys


def min_press_cost(w, k):
    n = len(w)
    heap = list(w)
    # Every press turns k lumps into 1, so it removes k - 1 lumps. To end with exactly one lump
    # using full presses only, the count minus 1 must be a multiple of k - 1. Pad with empty
    # lumps (weight 0, free to press) until it is.
    r = (n - 1) % (k - 1)
    if r != 0:
        for _ in range(k - 1 - r):
            heap.append(0)  # viz: pad
    heapq.heapify(heap)
    total = 0
    while len(heap) > 1:
        # Press the k lightest lumps together.
        press = 0
        for _ in range(k):
            got = heapq.heappop(heap)
            press += got  # viz: take
        total += press  # viz: press
        heapq.heappush(heap, press)
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    print(min_press_cost(w, k))


main()
