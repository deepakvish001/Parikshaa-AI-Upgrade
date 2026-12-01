import sys

# Slow idea with O(1) extra memory: for each station of line A, walk the whole of line B to see
# whether it appears there. Correct, but about lenA * lenB moves.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3 + n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    answer = -1
    pa = a
    while pa != 0 and answer == -1:
        pb = b
        while pb != 0:
            if pb == pa:
                answer = pa
                break
            pb = nxt[pb]
        pa = nxt[pa]
    out.append(str(answer))
print("\n".join(out))
