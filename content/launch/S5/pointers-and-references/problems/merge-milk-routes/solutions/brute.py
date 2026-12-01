import sys

# Brute force: read both routes into lists of (time, route, place, packet) and sort them.
# Route A is 0 and route B is 1, so A wins ties; the place keeps each route's own order.
data = sys.stdin.read().split()
n = int(data[0])
a, b = int(data[1]), int(data[2])
tm = [0] + [int(x) for x in data[3:3 + n]]
nxt = [0] + [int(x) for x in data[3 + n:3 + 2 * n]]
items = []
for route, head in ((0, a), (1, b)):
    cur, place = head, 0
    while cur != 0:
        items.append((tm[cur], route, place, cur))
        cur = nxt[cur]
        place += 1
items.sort()
print(" ".join(str(x[3]) for x in items))
