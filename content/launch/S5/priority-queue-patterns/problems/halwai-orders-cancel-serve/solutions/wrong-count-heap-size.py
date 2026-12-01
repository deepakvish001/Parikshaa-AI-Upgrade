import heapq
import sys

# Wrong: answers "n" with the size of the heap. With lazy deletion the heap still holds the
# entries of cancelled orders that have not reached the top yet, so the count is too big.
data = sys.stdin.buffer.read().split()
q = int(data[0])
heap = []
state = [0]
out = []
pos = 1
for _ in range(q):
    op = data[pos].decode()
    pos += 1
    if op == "a":
        oid = len(state)
        state.append(0)
        heapq.heappush(heap, (-int(data[pos]), oid))
        pos += 1
    elif op == "c":
        oid = int(data[pos])
        pos += 1
        if state[oid] == 0:
            state[oid] = 2
    elif op == "s":
        while heap and state[heap[0][1]] != 0:
            heapq.heappop(heap)
        if not heap:
            out.append("EMPTY")
        else:
            negamt, oid = heapq.heappop(heap)
            state[oid] = 1
            out.append(str(oid))
    else:
        out.append(str(len(heap)))
print("\n".join(out))
