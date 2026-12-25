import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, p, x = map(int, data[1 + 4 * i:5 + 4 * i])
        row, days = [1], 0
        for n in range(b + 1):
            if n >= a and sum(1 for v in row if v) == x:
                days += 1
            row = [1] + [(row[j] + row[j + 1]) % p for j in range(len(row) - 1)] + [1]
        print(days)


main()
