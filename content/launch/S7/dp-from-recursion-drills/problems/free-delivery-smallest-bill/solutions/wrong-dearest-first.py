import sys


def smallest_bill(n, t, price):
    got = 0
    for p in sorted(price, reverse=True):
        got += p
        if got >= t:
            return got
    return -1
    top = sum(price)
    can = [1] + [0] * top
    for p in price:
        for s in range(top, p - 1, -1):
            if can[s - p]:
                can[s] = 1
        seen = sum(can)  # viz: thing
    for s in range(t, top + 1):
        if can[s]:
            return s
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_bill(data[0], data[1], data[2:]))


main()
