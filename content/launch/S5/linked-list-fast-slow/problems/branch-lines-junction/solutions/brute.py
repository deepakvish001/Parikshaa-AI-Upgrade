import sys

# Brute force: mark every station of line A, then walk line B and stop at the first marked station.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3 + n
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    on_a = [False] * (n + 1)
    cur = a
    while cur != 0:
        on_a[cur] = True
        cur = nxt[cur]
    cur = b
    while cur != 0 and not on_a[cur]:
        cur = nxt[cur]
    out.append(str(cur) if cur != 0 else "-1")
print("\n".join(out))
