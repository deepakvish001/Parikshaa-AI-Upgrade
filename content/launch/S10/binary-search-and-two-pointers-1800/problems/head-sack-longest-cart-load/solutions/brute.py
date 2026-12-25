import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c, h = data[:3]
    w = data[3:]
    best, start = 0, 0
    for i in range(n):
        total, head = 0, 0
        for j in range(i, n):
            total += w[j]
            if w[j] <= h:
                head = max(head, w[j])
            if total - head > c:
                break
            if j - i + 1 > best:
                best, start = j - i + 1, i + 1
    print(best, start)


main()
