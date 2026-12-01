import sys

# Slow idea with O(1) extra memory: at every step, walk again from the start to see whether the
# current stop was already passed. It is correct, but a route of 10^5 stops needs about 5 * 10^9 moves.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, s = int(data[pos]), int(data[pos + 1])
    pos += 2
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    prev, cur, k = 0, s, 0
    answer = "-1"
    while cur != 0:
        p = s
        repeat = False
        for _ in range(k):
            if p == cur:
                repeat = True
                break
            p = nxt[p]
        if repeat:
            answer = f"{cur} {prev}"
            break
        prev, cur, k = cur, nxt[cur], k + 1
    out.append(answer)
print("\n".join(out))
