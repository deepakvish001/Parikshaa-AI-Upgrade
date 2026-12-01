import sys


def largest_in_histogram(height):
    # Largest rectangle under bars of width 1. When a bar is popped, it is the lowest bar of its
    # best rectangle: the right edge is just before j, the left edge is just after the new top.
    stack = []  # indices; heights rise from bottom to top
    best = 0
    m = len(height)
    for j in range(m + 1):
        cur = height[j] if j < m else 0  # j == m is a bar of height 0: it pops everything
        while stack and height[stack[-1]] >= cur:
            top = stack.pop()
            left = stack[-1] if stack else -1
            area = height[top] * (j - left - 1)  # viz: measure
            if area > best:
                best = area
        stack.append(j)
    return best


def largest_free_rectangle(grid):
    # height[c] = how many free tiles stand in an unbroken run in column c, ending at this row.
    m = len(grid[0])
    height = [0] * m
    best = 0
    for row in grid:
        for c in range(m):
            if row[c] == ".":
                height[c] += 1
            else:
                height[c] = 0  # a blocked tile breaks the run
        best = max(best, largest_in_histogram(height))
    return best


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    grid = data[2:2 + n]
    print(largest_free_rectangle(grid))


main()
