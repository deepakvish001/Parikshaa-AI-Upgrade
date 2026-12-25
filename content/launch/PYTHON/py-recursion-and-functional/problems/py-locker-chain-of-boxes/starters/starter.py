import sys


def open_locker(locker):
    # TODO: your code here
    return (0, 0)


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
