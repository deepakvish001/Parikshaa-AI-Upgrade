import sys

# Brute force: copy the colour codes into a Python list in train order and compare it with its reverse.
data = sys.stdin.read().split()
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
    codes = []
    cur = head
    while cur != 0:
        codes.append(val[cur])
        cur = nxt[cur]
    out.append("YES" if codes == codes[::-1] else "NO")
    out.append(" ".join(map(str, codes)))
print("\n".join(out))
