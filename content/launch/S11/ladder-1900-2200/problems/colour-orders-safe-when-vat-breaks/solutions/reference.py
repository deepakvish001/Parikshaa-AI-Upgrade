import sys


def safe_orders(k, vats):
    # vats are masks below 2^k. Return the number of safe orders.
    size = 1 << k
    once = [0] * size
    twice = [0] * size
    for v in vats:
        twice[v] |= once[v]
        once[v] |= v
    for j in range(k):
        bit = 1 << j
        for start in range(bit, size, bit * 2):
            low = once[start - bit:start]
            high = once[start:start + bit]
            twice[start:start + bit] = [a | b | (c & d) for a, b, c, d in zip(twice[start:start + bit], twice[start - bit:start], high, low)]  # viz: merge
            once[start:start + bit] = map(int.__or__, high, low)
    total = 0
    for order in range(1, size):
        if twice[order] == order:
            total += 1  # viz: safe
    return total


def main():
    data = sys.stdin.read().split()
    print(safe_orders(int(data[0]), [int(x) for x in data[2:]]))


main()
