import sys


def main():
    data = sys.stdin.read().split()
    for s in data[1:]:
        stack = []
        for ch in s:
            stack.append(ch)
            while len(stack) > 1 and stack[-1] == stack[-2]:
                kind = stack.pop()
                stack.pop()
                stack.append("N" if kind == "M" else "M")
        print(len(stack))


main()
