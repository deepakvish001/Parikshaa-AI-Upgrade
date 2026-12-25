import sys


def main():
    a, b, c, d = map(int, sys.stdin.read().split())
    row = [0] * (b + 1)
    for i in range(a + 1):
        for j in range(b + 1):
            if not 0 <= c + i - j <= d:
                row[j] = 0
            elif i == 0 and j == 0:
                row[j] = 1
            else:
                up = row[j] if i else 0
                left = row[j - 1] if j else 0
                row[j] = (up + left) % 1000000007
    print(row[b])


main()
