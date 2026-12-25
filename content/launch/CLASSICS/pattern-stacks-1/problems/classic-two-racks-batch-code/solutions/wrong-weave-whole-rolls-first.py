import sys


def main():
    data = sys.stdin.read().split()
    k, a, b = int(data[0]), data[1], data[2]
    line = []
    while a or b:
        if a > b:
            line.append(a[0])
            a = a[1:]
        else:
            line.append(b[0])
            b = b[1:]
    drop = len(line) - k
    stack = []
    for digit in line:
        while drop and stack and stack[-1] < digit:
            stack.pop()
            drop -= 1
        stack.append(digit)
    print("".join(stack[:k]))


main()
