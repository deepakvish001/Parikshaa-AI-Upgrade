import heapq
import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # heapq is a min-heap of tuples, and tuples compare field by field. (-priority, time, name)
    # puts the highest priority first, then the earliest time, then the smallest name.
    # Python ints never overflow, so -priority is always safe.
    heap = []
    pos = 1
    for k in range(q):
        if data[pos] == b"add":
            name = data[pos + 1].decode()
            p = int(data[pos + 2])
            t = int(data[pos + 3])
            pos += 4
            heapq.heappush(heap, (-p, t, name))                                # viz: add
        else:
            pos += 1
            if heap:
                neg, t, name = heapq.heappop(heap)
                out.append(name)                                               # viz: serve
            else:
                out.append("IDLE")                                             # viz: idle
    sys.stdout.write("\n".join(out) + "\n")


main()
