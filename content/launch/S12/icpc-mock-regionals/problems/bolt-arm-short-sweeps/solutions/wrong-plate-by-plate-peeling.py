import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    a = data[2:]
    total = 0
    for i in range(n):
        k = a[i]
        total += k
        for j in range(i, min(n, i + L)):
            k = min(k, a[j])
            if not k:
                break
            a[j] -= k
    print(total)


main()
