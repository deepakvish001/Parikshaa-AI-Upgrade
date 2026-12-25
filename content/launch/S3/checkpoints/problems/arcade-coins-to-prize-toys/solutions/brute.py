import sys


def largest(cost, money):
    low, high = 0, money
    while low < high:
        mid = (low + high + 1) // 2
        if mid * cost <= money:
            low = mid
        else:
            high = mid - 1
    return low


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        m, c, w, p = data[1 + 4 * i: 5 + 4 * i]
        tickets = largest(c, m) * w
        toys = largest(p, tickets)
        print(toys, tickets - toys * p)


main()
