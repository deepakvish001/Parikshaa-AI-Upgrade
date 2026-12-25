import sys


def open_locker(locker):
    value, depth = 0, 1
    waiting = [(locker, 1)]
    while waiting:
        box, level = waiting.pop()
        if box:
            depth = max(depth, level)
        sign = 1 if level % 2 else -1
        for item in box:
            if isinstance(item, list):
                waiting.append((item, level + 1))
            else:
                value += sign * item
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
