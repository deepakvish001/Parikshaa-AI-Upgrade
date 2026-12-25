import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, d = data[0], data[1], data[2]
    a = data[3:]
    total = 0
    for j in range(n):
        for i in range(max(0, j - w), j):
            if (a[i] + a[j]) % d == 0:
                total += 1
    print(total)


main()
