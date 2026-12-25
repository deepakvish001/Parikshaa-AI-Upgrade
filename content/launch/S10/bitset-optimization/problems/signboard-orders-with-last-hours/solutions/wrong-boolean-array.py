import sys


def busiest_hours(t, d):
    can = [True] + [False] * max(d)
    for last, hours in sorted(zip(d, t)):
        for total in range(last, hours - 1, -1):
            if can[total - hours]:
                can[total] = True
    return max(i for i, ok in enumerate(can) if ok)
    reach = 1
    orders = sorted(zip(d, t))
    for i, (last, hours) in enumerate(orders):
        room = last - hours
        if room >= 0:
            reach |= (reach & ((1 << (room + 1)) - 1)) << hours  # viz: order
    return reach.bit_length() - 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(busiest_hours(data[1:1 + 2 * n:2], data[2:2 + 2 * n:2]))


main()
