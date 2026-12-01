import sys

# Mistake: counts only the longest good block for each right end (1 per non-empty window),
# not the right - left + 1 blocks that end there. The blocks inside the window are missed.
data = sys.stdin.buffer.read().split()
n, S = int(data[0]), int(data[1])
r = [int(x) for x in data[2:2 + n]]
left = total = count = 0
for right in range(n):
    total += r[right]
    while total > S:
        total -= r[left]
        left += 1
    if left <= right:
        count += 1
print(count)
