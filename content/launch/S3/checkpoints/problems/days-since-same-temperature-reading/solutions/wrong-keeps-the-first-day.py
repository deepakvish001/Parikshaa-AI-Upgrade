import sys


def days_since(n, temp):
    last = {}
    answer = []
    for i in range(n):
        answer.append(i - last[temp[i]] if temp[i] in last else -1)  # viz: look
        last.setdefault(temp[i], i)
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(*days_since(n, data[1:1 + n]))


main()
