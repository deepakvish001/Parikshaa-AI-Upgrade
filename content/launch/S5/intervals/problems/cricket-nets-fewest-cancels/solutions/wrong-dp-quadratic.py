import sys

# Correct idea, too slow: sort by end and let keep[i] = the most sessions we can keep that end with session i,
# looking back at every earlier session j with r[j] <= l[i]. That is O(n^2): about 1.25 * 10^9 steps for
# 5 * 10^4 sessions.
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
    keep = [1] * n
    for i in range(n):
        li = b[i][0]
        best = 0
        for j in range(i):
            if b[j][1] <= li and keep[j] > best:
                best = keep[j]
        keep[i] = best + 1
    out.append(str(n - max(keep)))
print("\n".join(out))
