import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rows = [data[1 + 3 * i: 4 + 3 * i] for i in range(n)]
    total = 0
    for i in range(n):
        a = rows[i]
        for j in range(i + 1, n):
            b = rows[j]
            if a[0] != b[0] and a[1] != b[1] and a[2] != b[2]:
                total += 1
    print(total)


main()
