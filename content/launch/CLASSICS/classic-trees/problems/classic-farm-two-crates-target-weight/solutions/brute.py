import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    a = sorted(d[2::3][:n])
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] + a[j] == k:
                print(a[i], a[j])
                return
    print(0, 0)


main()
