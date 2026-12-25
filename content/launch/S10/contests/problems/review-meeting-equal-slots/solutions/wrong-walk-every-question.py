import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    answers = []
    for t in range(q):
        s, x = data[2 + n + 2 * t], data[3 + n + 2 * t]
        top = 0
        count = 0
        for i in range(s - 1, n):
            top = max(top, a[i])
            if top * (i - s + 2) > x:
                break
            count = i - s + 2
        answers.append(count)
    print(*answers)


main()
