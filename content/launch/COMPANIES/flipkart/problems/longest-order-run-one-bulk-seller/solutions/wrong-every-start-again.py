import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = data[2:2 + n]
    best, start = 0, 0
    for i in range(n):
        count = {}
        heavy = 0
        for j in range(i, n):
            count[a[j]] = count.get(a[j], 0) + 1
            if count[a[j]] == k + 1:
                heavy += 1
                if heavy > 1:
                    break
            if j - i + 1 > best:
                best, start = j - i + 1, i + 1
    print(best, start)


main()
