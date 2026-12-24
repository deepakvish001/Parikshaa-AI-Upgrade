import sys


def main():
    data = sys.stdin.read().split()
    code, k = data[0], int(data[1])
    stack, i = [], 0
    while i < len(code):
        ch = code[i]
        if ch.isdigit():
            stack.append([i + 2, int(ch) - 1])
            i += 2
        elif ch == "]":
            if stack[-1][1]:
                stack[-1][1] -= 1
                i = stack[-1][0]
            else:
                stack.pop()
                i += 1
        else:
            k -= 1
            if not k:
                print(ch)
                return
            i += 1
    print("-")


main()
