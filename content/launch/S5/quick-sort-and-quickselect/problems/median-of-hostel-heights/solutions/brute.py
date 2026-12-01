import sys

# Brute force: sort each list, read the lower median at index (n - 1) // 2, count by a loop.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, d = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    m = sorted(a)[(n - 1) // 2]
    out.append(f"{m} {sum(1 for h in a if abs(h - m) <= d)}")
print("\n".join(out))
