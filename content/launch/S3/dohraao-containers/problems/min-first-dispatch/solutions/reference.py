import sys
from heapq import heappush, heappop

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # heapq is a min-heap, and the tuple (t, id) compares t first, then id: exactly the order
    # the van wants. A heap cannot delete from the middle, so cancel only takes the id out of
    # `waiting`; send throws away stale entries from the top before it trusts heap[0].
    heap = []
    waiting = set()
    pos = 1
    for k in range(q):
        op = data[pos]
        if op == b"add":
            pid, t = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            heappush(heap, (t, pid))
            waiting.add(pid)                                                   # viz: add
        elif op == b"cancel":
            pid = int(data[pos + 1])
            pos += 2
            waiting.discard(pid)                                               # viz: cancel
        else:
            pos += 1
            while heap and heap[0][1] not in waiting:
                t, pid = heappop(heap)                                         # viz: skip
            if heap:
                t, pid = heappop(heap)
                waiting.discard(pid)
                out.append(str(pid))                                           # viz: send
            else:
                out.append("IDLE")                                             # viz: idle
    sys.stdout.write("\n".join(out) + "\n")


main()
