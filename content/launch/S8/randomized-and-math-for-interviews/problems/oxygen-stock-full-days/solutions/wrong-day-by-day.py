import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        a, d, b = data[1 + 3 * c:4 + 3 * c]
        days, need, stock = 0, a, b
        while need <= stock:
            stock -= need
            need += d
            days += 1
        print(days)


main()
