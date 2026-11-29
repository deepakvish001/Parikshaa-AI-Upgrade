import sys


# Wrong: treats p as a 0-based box number. It reads shelf[p] instead of shelf[p - 1], so every
# answer is the item one place to the right, and the last item of a shelf is reported as OUT.
def item_at(shelves, s, p):
    shelf = shelves[s - 1]
    if p < len(shelf):
        return shelf[p]
    return -1


data = sys.stdin.buffer.read().split()
pos = 0
n = int(data[pos])
pos += 1
shelves = []
for _ in range(n):
    k = int(data[pos])
    pos += 1
    shelves.append([int(x) for x in data[pos:pos + k]])
    pos += k
q = int(data[pos])
pos += 1
out = []
for _ in range(q):
    s, p = int(data[pos]), int(data[pos + 1])
    pos += 2
    ans = item_at(shelves, s, p)
    out.append("OUT" if ans == -1 else str(ans))
print("\n".join(out))
