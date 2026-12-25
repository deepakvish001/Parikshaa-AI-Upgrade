import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    p = data[1:1 + n]
    a = data[1 + n:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(p[j]):
                if (a[i] + k * p[i] - a[j]) % p[j] == 0:
                    total += 1
                    break
    print(total)


main()
