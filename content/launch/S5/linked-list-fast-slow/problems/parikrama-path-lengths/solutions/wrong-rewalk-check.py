import sys

# Slow idea with O(1) extra memory: at step k, walk again from the start for k boards to find the first
# time the current board appeared. Correct, but about n^2 / 2 moves on a long trail.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    pos += 2
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    cur, k = s, 0
    answer = None
    while cur != 0:
        p = s
        for i in range(k):
            if p == cur:
                answer = f"{i} {k - i}"
                break
            p = nxt[p]
        if answer is not None:
            break
        cur, k = nxt[cur], k + 1
    out.append(answer if answer is not None else f"{k} 0")
print("\n".join(out))
