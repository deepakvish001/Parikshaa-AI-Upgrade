import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    a = data[2:]
    total = [0]
    for x in a:
        total.append(total[-1] + x)
    best, answer = 0, None
    for i in range(0, n - k + 1):
        for j in range(i + k, n - k + 1):
            for m in range(j + k, n - k + 1):
                got = total[i + k] - total[i] + total[j + k] - total[j] + total[m + k] - total[m]
                if got > best:
                    best, answer = got, (i + 1, j + 1, m + 1)
    print(*answer)


main()
