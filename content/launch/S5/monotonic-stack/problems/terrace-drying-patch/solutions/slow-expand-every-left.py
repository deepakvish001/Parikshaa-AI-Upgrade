import sys


# Slow: the same column heights, but each row's histogram is solved by fixing the left edge
# and walking right with the lowest bar so far. O(n * m^2): about 2 * 10^8 steps on a
# 400 x 1000 terrace.
def largest_in_histogram(height):
    best = 0
    m = len(height)
    for left in range(m):
        low = height[left]
        for right in range(left, m):
            if height[right] < low:
                low = height[right]
            if low == 0:
                break
            area = low * (right - left + 1)
            if area > best:
                best = area
    return best


data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
grid = data[2:2 + n]
height = [0] * m
best = 0
for row in grid:
    for c in range(m):
        height[c] = height[c] + 1 if row[c] == "." else 0
    best = max(best, largest_in_histogram(height))
print(best)
