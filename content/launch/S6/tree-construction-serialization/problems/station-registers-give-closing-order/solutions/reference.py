import sys


def closing_order(opening, track):
    # Return the codes in closing order.
    n = len(opening)
    left = [0] * (n + 1)
    right = [0] * (n + 1)
    stack = [opening[0]]
    done = 0
    for code in opening[1:]:
        last = 0
        while stack and stack[-1] == track[done]:
            last = stack.pop()
            done += 1
        if last:
            right[last] = code
        else:
            left[stack[-1]] = code
        stack.append(code)  # viz: add
    order = []
    todo = [opening[0]]
    while todo:
        at = todo.pop()
        order.append(at)
        if left[at]:
            todo.append(left[at])
        if right[at]:
            todo.append(right[at])
    order.reverse()
    return order


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(*closing_order(data[1 : n + 1], data[n + 1 :]))


main()
