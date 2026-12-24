import sys


def main():
    code, k = sys.stdin.read().split()
    k = int(k)
    stack = [[]]
    times = []
    number = 0
    for ch in code:
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == "(":
            times.append(number)
            number = 0
            stack.append([])
        elif ch == ")":
            text = "".join(stack.pop())
            stack[-1].append(text * times.pop())
        else:
            stack[-1].append(ch)
    full = "".join(stack[0])
    print(full[k - 1] if k <= len(full) else "-")


main()
