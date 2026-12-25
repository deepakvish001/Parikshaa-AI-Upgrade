import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = data[2:2 + n]
    best, start = 0, 0
    for i in range(n):
        for j in range(i, n):
            part = a[i:j + 1]
            heavy = sum(1 for s in set(part) if part.count(s) > k)
            if heavy <= 1 and j - i + 1 > best:
                best, start = j - i + 1, i + 1
    print(best, start)


main()
