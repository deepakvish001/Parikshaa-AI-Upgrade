import heapq
import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    # heapq keeps a plain list as a MIN-heap: heap[0] is the smallest. We keep only the k
    # largest scores so far, so heap[0] is the k-th largest. A new score that is not bigger
    # than heap[0] can never be in the top k; a bigger one replaces heap[0].
    heap = []
    for i in range(n):
        x = int(data[2 + i])
        if len(heap) < k:
            heapq.heappush(heap, x)                                            # viz: grow
        elif x > heap[0]:
            heapq.heapreplace(heap, x)                                         # viz: swap
        if len(heap) < k:
            out.append("-1")                                                   # viz: wait
        else:
            out.append(str(heap[0]))                                           # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
