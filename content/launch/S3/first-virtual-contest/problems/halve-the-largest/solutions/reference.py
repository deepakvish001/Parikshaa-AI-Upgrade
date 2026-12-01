import heapq
import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = list(map(int, data[pos + 2:pos + 2 + n]))
        pos += 2 + n
        # heapq is a min-heap, so we store -price: the smallest stored number is the highest price.
        heap = [-v for v in a]
        heapq.heapify(heap)
        for j in range(k):
            x = -heap[0]               # the highest price right now
            y = x // 2
            heapq.heapreplace(heap, -y)   # viz: halve
        total = -sum(heap)   # Python ints never overflow; C++ and Java need 64 bits here
        out.append(str(total))   # viz: total
    sys.stdout.write("\n".join(out) + "\n")


main()
