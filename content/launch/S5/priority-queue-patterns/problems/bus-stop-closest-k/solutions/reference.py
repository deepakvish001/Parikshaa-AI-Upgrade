import heapq
import sys


def closest_k(h, T, k):
    # A max-heap of the k closest so far. Python's heapq is a min-heap, so we store
    # (-distance, -roll): the top is then the farthest kept student, and among equal
    # distances the one with the larger roll number.
    heap = []
    for i in range(len(h)):
        roll = i + 1
        d = abs(h[i] - T)
        heapq.heappush(heap, (-d, -roll))  # viz: push
        if len(heap) > k:
            top = heapq.heappop(heap)
            gone_d, gone_roll = -top[0], -top[1]  # viz: evict
    # The heap holds the k answers in no useful order: sort them, closest first, smaller roll on a tie.
    kept = sorted((-nd, -nr) for nd, nr in heap)
    return [roll for d, roll in kept]


def main():
    data = sys.stdin.buffer.read().split()
    n, k, T = int(data[0]), int(data[1]), int(data[2])
    h = [int(x) for x in data[3:3 + n]]
    sys.stdout.write(" ".join(map(str, closest_k(h, T, k))) + "\n")


main()
