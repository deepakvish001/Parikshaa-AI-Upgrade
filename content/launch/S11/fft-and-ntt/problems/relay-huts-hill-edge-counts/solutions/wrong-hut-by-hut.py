import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, p, q = data[:4]
    row = data[4:4 + c]
    left = data[4 + c:]
    last = []
    for i in range(r):
        before = left[i]
        for j in range(c):
            before = (p * before + q * row[j]) % 998244353
            row[j] = before
        last.append(before)
    print(*row)
    print(*last)


main()
