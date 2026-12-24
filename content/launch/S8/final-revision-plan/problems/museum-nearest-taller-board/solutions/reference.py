import sys


def closest_taller(heights):
    # Return the 1-based number of the closest strictly taller board for every board, or -1.
    n = len(heights)
    left = [-1] * n
    stack = []
    for i in range(n):
        while stack and heights[stack[-1]] <= heights[i]:
            stack.pop()
        if stack:
            left[i] = stack[-1]
        stack.append(i)  # viz: left
    answer = [-1] * n
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and heights[stack[-1]] <= heights[i]:
            stack.pop()
        right = stack[-1] if stack else -1
        if left[i] >= 0 and (right < 0 or i - left[i] <= right - i):
            answer[i] = left[i] + 1
        elif right >= 0:
            answer[i] = right + 1
        stack.append(i)  # viz: right
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*closest_taller(data[1:]))


main()
