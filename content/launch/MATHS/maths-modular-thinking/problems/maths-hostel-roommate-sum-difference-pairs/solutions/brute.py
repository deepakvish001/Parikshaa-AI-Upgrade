import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    a = data[3:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if (a[i] + a[j]) % k == 0 and abs(a[i] - a[j]) % m == 0:
                total += 1
    print(total)


main()
