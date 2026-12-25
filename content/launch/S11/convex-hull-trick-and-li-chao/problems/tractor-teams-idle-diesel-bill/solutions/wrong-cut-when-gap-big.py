import sys


def main():
    data = sys.stdin.read().split()
    n, k, fee = int(data[0]), int(data[1]), int(data[2])
    a = sorted(int(x) for x in data[3:])
    total, start = 0, 0
    for i in range(1, n):
        if i - start >= k and n - i >= k and (a[i] - a[start]) ** 2 > fee:
            total += fee + (a[i - 1] - a[start]) ** 2
            start = i
    print(total + fee + (a[n - 1] - a[start]) ** 2)


main()
