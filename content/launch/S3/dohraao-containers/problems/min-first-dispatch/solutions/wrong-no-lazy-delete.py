import sys
from heapq import heappush, heappop

# Bug: a heap cannot delete from the middle, and this code simply ignores cancel. send then
# dispatches parcels that were cancelled long ago: with 3, 9 and 4 waiting and 9 cancelled,
# the 2nd send prints 9.
data = sys.stdin.buffer.read().split()
q = int(data[0])
heap = []
out = []
pos = 1
for _ in range(q):
    op = data[pos]
    if op == b"add":
        heappush(heap, (int(data[pos + 2]), int(data[pos + 1])))
        pos += 3
    elif op == b"cancel":
        pos += 2
    else:
        pos += 1
        out.append(str(heappop(heap)[1]) if heap else "IDLE")
sys.stdout.write("\n".join(out) + "\n")
