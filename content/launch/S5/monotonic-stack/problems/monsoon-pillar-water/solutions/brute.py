import sys

# Brute force: the water above pillar i is min(tallest on the left, tallest on the right) - h[i],
# with both tallest values found by scanning. O(n^2).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    h = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    total = 0
    for i in range(n):
        level = min(max(h[:i + 1]), max(h[i:]))
        total += level - h[i]
    out.append(str(total))
print("\n".join(out))
