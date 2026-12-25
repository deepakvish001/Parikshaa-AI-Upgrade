import sys


def main():
    data = sys.stdin.read().split()
    pay = {data[2 + 2 * i]: int(data[3 + 2 * i]) for i in range(int(data[1]))}
    stack, total = [], 0
    for c in data[0]:
        if stack and stack[-1] + c in pay:
            total += pay[stack.pop() + c]
        else:
            stack.append(c)
    print(total)


main()
