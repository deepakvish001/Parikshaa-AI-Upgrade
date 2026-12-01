import sys

# Slow idea with O(1) extra memory and no changes: for each i, walk from the engine to coach i and to
# coach len - 1 - i and compare them. Correct, but about len^2 / 2 moves for a long mirror train.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head = int(data[pos]), int(data[pos + 1])
    pos += 2
    val = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    length = 0
    cur = head
    while cur != 0:
        length += 1
        cur = nxt[cur]
    ok = True
    for i in range(length // 2):
        x = head
        for _ in range(i):
            x = nxt[x]
        y = head
        for _ in range(length - 1 - i):
            y = nxt[y]
        if val[x] != val[y]:
            ok = False
            break
    out.append("YES" if ok else "NO")
    codes = []
    cur = head
    while cur != 0:
        codes.append(str(val[cur]))
        cur = nxt[cur]
    out.append(" ".join(codes))
print("\n".join(out))
