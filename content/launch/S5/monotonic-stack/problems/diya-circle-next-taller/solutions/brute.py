import sys

# Brute force: from every diya, walk clockwise one step at a time until a taller diya appears.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    h = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    ans = []
    for i in range(n):
        found = -1
        for d in range(1, n):
            if h[(i + d) % n] > h[i]:
                found = d
                break
        ans.append(found)
    out.append(" ".join(map(str, ans)))
print("\n".join(out))
