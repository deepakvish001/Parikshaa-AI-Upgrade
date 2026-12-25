import sys


def total_chairs(a, d, n):
    # a chairs in row 1, each next row d more, n rows. Return all the chairs.
    return int(n * (2 * a + (n - 1) * d) / 2)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    totals = []
    for i in range(t):
        a, d, n = (int(x) for x in data[1 + 3 * i:4 + 3 * i])
        totals.append(total_chairs(a, d, n))  # viz: hall
    for total in totals:
        print(total)


main()
