import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for k in range(data[0]):
        n, m = data[1 + 2 * k], data[2 + 2 * k]
        found = 0
        for i in range(n):
            for j in range(m):
                if i * m < (j + 1) * n and j * n < (i + 1) * m and (i + j) % 2 == 0:
                    found += 1
        print(found)


main()
