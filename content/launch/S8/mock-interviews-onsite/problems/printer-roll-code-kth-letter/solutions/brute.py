import sys


def main():
    data = sys.stdin.read().split()
    code, k = data[0], int(data[1])
    stack, cur, d = [], "", 0
    for ch in code:
        if ch.isdigit():
            d = int(ch)
        elif ch == "[":
            stack.append((cur, d))
            cur = ""
        elif ch == "]":
            before, times = stack.pop()
            cur = before + cur * times
        else:
            cur += ch
    print(cur[k - 1] if k <= len(cur) else "-")


main()
