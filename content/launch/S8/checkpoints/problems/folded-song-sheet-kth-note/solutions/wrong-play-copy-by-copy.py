import sys


def kth_note(sheet, k):
    cap = 10**18 + 1
    length = {}
    close = {}
    stack = []
    total = 0
    number = 0
    for i, ch in enumerate(sheet):
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == "(":
            stack.append((i, total, number))
            total = number = 0
        elif ch == ")":
            start, before, times = stack.pop()
            length[start] = total
            close[start] = i
            total = min(cap, before + total * times)
        else:
            total = min(cap, total + 1)
    i = 0
    number = 0
    while i < len(sheet):
        ch = sheet[i]  # viz: step
        if ch.isdigit():
            number = number * 10 + int(ch)
        elif ch == "(":
            copies = 0
            while copies < number and k > length[i]:
                k -= length[i]
                copies += 1
            if copies == number:
                i = close[i]
            number = 0
        elif ch != ")":
            if k == 1:
                return ch
            k -= 1
        i += 1
    return "-"


def main():
    data = sys.stdin.read().split()
    print(kth_note(data[1], int(data[0])))


main()
