import sys
import heapq

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # heapq keeps a plain list as a min-heap: heap[0] is always the smallest value.
    # heappush and heappop are O(log n). Python ints never overflow.
    heap = []
    p = 1
    for i in range(q):
        cmd = data[p]
        p += 1
        if cmd == b"push":
            x = int(data[p])
            p += 1
            heapq.heappush(heap, x)                                # viz: push
        elif heap:
            out.append(str(heapq.heappop(heap)))                   # viz: pop
        else:
            out.append("EMPTY")                                    # viz: empty
    sys.stdout.write("\n".join(out) + "\n")


main()
