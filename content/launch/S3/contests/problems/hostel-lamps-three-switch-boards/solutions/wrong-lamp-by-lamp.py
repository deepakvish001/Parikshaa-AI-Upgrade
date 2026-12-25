import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, a, b, c = (int(x) for x in data[1 + 4 * i:5 + 4 * i])
        total = 0
        for lamp in range(1, n + 1):
            on = False
            if lamp % a == 0:
                on = not on
            if lamp % b == 0:
                on = False
            if lamp % c == 0:
                on = not on
            total += on
        print(total)


main()
