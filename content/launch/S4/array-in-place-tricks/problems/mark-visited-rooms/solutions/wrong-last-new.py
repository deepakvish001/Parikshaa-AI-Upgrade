import sys

# Mistake: stops 1 step early. It looks ahead at the next room's mark and, when it is already
# visited, prints the current room (the last new room) instead of the repeated room.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [0] + [int(x) for x in data[1:1 + n]]
r = 1
a[r] = -a[r]
count = 1
while a[abs(a[r])] > 0:
    nxt = abs(a[r])
    a[nxt] = -a[nxt]
    count += 1
    r = nxt
print(count, r)
