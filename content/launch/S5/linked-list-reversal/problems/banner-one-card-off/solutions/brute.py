import sys

# Brute force: read the banner into a string, then try "remove nothing" and every single removal.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, head = int(data[pos]), int(data[pos + 1])
    ch = " " + data[pos + 2]
    pos += 3
    nxt = [0] + [int(x) for x in data[pos:pos + n]]
    pos += n
    s = []
    cur = head
    while cur != 0:
        s.append(ch[cur])
        cur = nxt[cur]
    s = "".join(s)
    ok = s == s[::-1] or any((s[:i] + s[i + 1:]) == (s[:i] + s[i + 1:])[::-1] for i in range(n))
    out.append("YES" if ok else "NO")
print("\n".join(out))
