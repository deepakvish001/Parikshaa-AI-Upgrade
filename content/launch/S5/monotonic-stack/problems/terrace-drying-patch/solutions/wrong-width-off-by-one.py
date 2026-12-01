import sys


# Wrong: the width is taken as j - left instead of j - left - 1, so every rectangle is
# measured one column too wide (it counts the shorter bar on the left as part of it).
def largest_in_histogram(height):
    stack = []
    best = 0
    m = len(height)
    for j in range(m + 1):
        cur = height[j] if j < m else 0
        while stack and height[stack[-1]] >= cur:
            top = stack.pop()
            left = stack[-1] if stack else -1
            best = max(best, height[top] * (j - left))
        stack.append(j)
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
