import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) % 2 for x in data[1:]]
    total = 0
    for l in range(len(a)):
        stack = []
        for r in range(l, len(a)):
            if stack and stack[-1] == a[r]:
                stack.pop()
            else:
                stack.append(a[r])
            total += len(stack)
    print(total)


main()
