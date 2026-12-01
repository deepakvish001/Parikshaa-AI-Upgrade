import sys

# Brute force: try every triple of days i < j < k, and take the smallest k that works.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    ans = -1
    for k in range(n):
        if any(a[i] < a[k] < a[j] for j in range(k) for i in range(j)):
            ans = k + 1
            break
    out.append(str(ans))
print("\n".join(out))
