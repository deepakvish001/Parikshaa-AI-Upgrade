import sys


def main():
    data = sys.stdin.read().split()
    stack = []
    for x in map(int, data[1:]):
        if stack and abs(stack[-1] - x) <= 1:
            stack.pop()
        else:
            stack.append(x)
    print(len(stack))


main()
