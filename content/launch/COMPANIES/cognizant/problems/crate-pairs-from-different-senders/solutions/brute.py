import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    w = data[2:2 + n]
    s = data[2 + n:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if s[i] != s[j] and (w[i] + w[j]) % k == 0:
                total += 1
    print(total)


main()
