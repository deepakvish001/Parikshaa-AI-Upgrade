import sys

# Brute force: for each round, compare every pair of positions.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    ok = True
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] == a[j]:
                ok = False
    out.append("YES" if ok else "NO")
print("\n".join(out))
