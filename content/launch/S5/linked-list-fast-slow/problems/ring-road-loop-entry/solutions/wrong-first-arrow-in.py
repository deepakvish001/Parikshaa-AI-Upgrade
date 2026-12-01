import sys

# Finds the entry with Floyd correctly, but then takes the closer as the first stop i (smallest number)
# with nxt[i] == entry. The stop just before the loop, or a stop off the route, can also point at the entry.


def loop_entry(nxt, s):
    slow = fast = s
    while True:
        if nxt[fast] == 0 or nxt[nxt[fast]] == 0:
            return -1
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
        if slow == fast:
            break
    slow = s
    while slow != fast:
        slow, fast = nxt[slow], nxt[fast]
    return slow


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    pos += 2
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    entry = loop_entry(nxt, s)
    if entry == -1:
        out.append("-1")
        continue
    closer = next(i for i in range(1, n + 1) if nxt[i] == entry)
    out.append(f"{entry} {closer}")
print("\n".join(out))
