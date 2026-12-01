import sys

# Wrong: treats a session that starts exactly when the last kept one ends as a clash (l > free_at),
# but a batch can leave the net at minute 30 while the next one starts at minute 30.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    b = []
    for _ in range(n):
        b.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    b.sort(key=lambda x: x[1])
    free_at = -1
    cancelled = 0
    for l, r in b:
        if l > free_at:
            free_at = r
        else:
            cancelled += 1
    out.append(str(cancelled))
print("\n".join(out))
