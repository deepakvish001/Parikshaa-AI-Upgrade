import sys

# Plainly correct: check every pair i < j. O(n^2), tiny tests only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] + a[j] >= k:
                count += 1
    out.append(str(count))
print("\n".join(out))
