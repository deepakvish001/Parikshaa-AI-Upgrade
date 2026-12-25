import sys


def stops_from_each(n, money):
    # money[i] belongs to shop i+1. Return n counts.
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + money[i]
    answer = [n] * n
    stack = []
    for i in range(n, -1, -1):
        while stack and total[stack[-1]] >= total[i]:
            stack.pop()
        if i < n and stack:
            answer[i] = min(n, stack[-1] - i - 1)  # viz: start
        stack.append(i)
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    money = [int(x) for x in data[1:]]
    print(*stops_from_each(n, money))


main()
