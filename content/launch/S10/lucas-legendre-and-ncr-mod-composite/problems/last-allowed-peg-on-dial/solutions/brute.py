import sys


def main():
    data = sys.stdin.read().split()
    t, p = int(data[0]), int(data[1])
    for i in range(t):
        n, limit = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        row = [1]
        for _ in range(n):
            row = [1] + [(row[j] + row[j + 1]) % p for j in range(len(row) - 1)] + [1]
        k = limit
        while row[k] == 0:
            k -= 1
        print(k, row[k])


main()
