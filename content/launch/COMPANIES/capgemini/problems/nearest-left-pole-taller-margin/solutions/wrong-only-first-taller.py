import sys


def wire_poles(h, d):
    # h holds the heights from left to right. Return the pole numbers (from 1), 0 for none.
    answer = []
    stack = []
    for i, height in enumerate(h):
        need = height + d
        low, high = 0, len(stack)
        while low < high:
            mid = (low + high) // 2
            if h[stack[mid]] >= need:
                low = mid + 1
            else:
                high = mid
        j = len(stack) - 1
        while j >= 0 and h[stack[j]] <= height:
            j -= 1
        answer.append(stack[j] + 1 if j >= 0 and h[stack[j]] >= need else 0)
        while stack and h[stack[-1]] <= height:
            stack.pop()
        stack.append(i)  # viz: push
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    print(*wire_poles(data[2:], d))


main()
