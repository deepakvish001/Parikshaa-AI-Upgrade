import sys


def safe_orders(k, vats):
    # vats are masks below 2^k. Return the number of safe orders.
    size = 1 << k
    once = [0] * size
    twice = [0] * size
    for v in vats:
        twice[v] |= once[v]
        once[v] |= v
    one, two = once[:], twice[:]
    for order in range(1, size):
        a, b = one[0], two[0]
        sub = order
        while sub:
            b |= two[sub] | (a & one[sub])
            a |= one[sub]
            sub = (sub - 1) & order
        twice[order] = b
    total = 0
    for order in range(1, size):
        if twice[order] == order:
            total += 1  # viz: safe
    return total


def main():
    data = sys.stdin.read().split()
    print(safe_orders(int(data[0]), [int(x) for x in data[2:]]))


main()
