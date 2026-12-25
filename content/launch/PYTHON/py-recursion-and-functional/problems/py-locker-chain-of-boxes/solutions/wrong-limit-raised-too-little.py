import sys


def open_locker(locker):
    sys.setrecursionlimit(5000)
    value, depth = 0, 1
    for item in locker:
        if isinstance(item, list):
            v, d = open_locker(item)
            value -= v
            depth = max(depth, d + 1)
        else:
            value += item
    return value, depth


def main():
    root = None
    stack = []
    for t in sys.stdin.read().split():
        if t == "[":
            inner = []
            if stack:
                stack[-1].append(inner)
            else:
                root = inner
            stack.append(inner)
        elif t == "]":
            stack.pop()
        else:
            stack[-1].append(int(t))
    print(*open_locker(root))


main()
