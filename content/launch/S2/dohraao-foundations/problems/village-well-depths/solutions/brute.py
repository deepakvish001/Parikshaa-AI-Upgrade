import sys

# Brute force: try every pair i < j.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, d = int(data[pos]), int(data[pos + 1])
    pos += 2
    depths = [int(x) for x in data[pos:pos + n]]
    pos += n
    ans = 0
    for i in range(n):
        for j in range(i + 1, n):
            if depths[i] + depths[j] == d:
                ans += 1
    out.append(str(ans))
print("\n".join(out))
