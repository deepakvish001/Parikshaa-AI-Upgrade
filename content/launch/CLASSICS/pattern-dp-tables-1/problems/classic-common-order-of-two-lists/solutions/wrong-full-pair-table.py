import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + n + m]
    above = [0] * (m + 1)
    for x in a:
        row = [0] * (m + 1)
        for j in range(1, m + 1):
            row[j] = above[j - 1] + 1 if x == b[j - 1] else max(above[j], row[j - 1])
        above = row
    print(above[m])


main()
