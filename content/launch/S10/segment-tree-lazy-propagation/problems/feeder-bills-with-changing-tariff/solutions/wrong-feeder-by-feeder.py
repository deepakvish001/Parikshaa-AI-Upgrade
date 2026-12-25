import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    power = [next(data) for _ in range(n)]
    bill = [0] * n
    tariff = 1
    for _ in range(q):
        kind = next(data)
        if kind == 1:
            l, r, v = next(data), next(data), next(data)
            power[l - 1:r] = [v] * (r - l + 1)
        elif kind == 2:
            tariff = next(data)
        elif kind == 3:
            h = next(data)
            for i in range(n):
                bill[i] += power[i] * tariff * h
        else:
            l, r = next(data), next(data)
            print(sum(bill[l - 1:r]))
            bill[l - 1:r] = [0] * (r - l + 1)


main()
