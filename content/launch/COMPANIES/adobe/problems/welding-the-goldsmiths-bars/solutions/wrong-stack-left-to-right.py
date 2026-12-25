import sys


def main():
    data = sys.stdin.read().split()
    stack = []
    for x in map(int, data[1 : 1 + int(data[0])]):
        while stack and abs(stack[-1] - x) <= 1:
            x = max(x, stack.pop()) + 1
        stack.append(x)
    print(len(stack))


main()
