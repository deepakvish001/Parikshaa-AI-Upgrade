import sys

# Counts the loop with "start at the next board, count each move until back at the meeting board",
# but starts the counter at 0, so every loop is reported one board short (a self-loop gives 0).
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    pos += 2
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    slow = fast = s
    met = False
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
        if slow == fast:
            met = True
            break
    if not met:
        length, cur = 0, s
        while cur != 0:
            length += 1
            cur = nxt[cur]
        out.append(f"{length} 0")
        continue
    lam = 0
    cur = nxt[slow]
    while cur != slow:
        cur = nxt[cur]
        lam += 1
    slow = s
    mu = 0
    while slow != fast:
        slow, fast = nxt[slow], nxt[fast]
        mu += 1
    out.append(f"{mu} {lam}")
print("\n".join(out))
