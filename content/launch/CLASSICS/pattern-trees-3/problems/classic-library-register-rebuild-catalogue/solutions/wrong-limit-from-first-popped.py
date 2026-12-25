import sys


def rebuild_shelf(n, pre):
    # pre is the register. Return the closing list, or [] when no search tree gives the register.
    left = [-1] * n
    right = [-1] * n
    stack = [0]
    low = 0
    for i in range(1, n):
        code = pre[i]
        if code < low:
            return []
        parent = -1
        first = -1
        while stack and pre[stack[-1]] < code:
            parent = stack.pop()
            if first < 0:
                first = parent
        if parent < 0:
            left[stack[-1]] = i
        else:
            right[parent] = i
            low = pre[first]
        stack.append(i)  # viz: place
    closing = []
    todo = [0]
    while todo:
        i = todo.pop()
        closing.append(pre[i])
        if left[i] >= 0:
            todo.append(left[i])
        if right[i] >= 0:
            todo.append(right[i])
    return closing[::-1]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pre = [int(x) for x in data[1:]]
    closing = rebuild_shelf(n, pre)
    if closing:
        print(*closing)
    else:
        print(-1)


main()
