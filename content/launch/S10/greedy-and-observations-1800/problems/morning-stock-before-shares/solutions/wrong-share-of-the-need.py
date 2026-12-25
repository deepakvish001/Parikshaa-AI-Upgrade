import sys


def morning_stock(F, d, c):
    need = F
    for i in range(len(d) - 1, -1, -1):
        m = need + c[i]
        need = m + m // (d[i] - 1)  # viz: back
        if need > 10**15:
            return -1
    return need


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(morning_stock(data[1], data[2::2], data[3::2]))


main()
