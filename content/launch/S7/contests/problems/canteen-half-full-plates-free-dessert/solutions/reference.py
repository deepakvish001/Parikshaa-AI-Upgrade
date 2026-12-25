import sys


def smallest_bill(h, f, k, t):
    reach = [1] + [0] * k
    for half, full in zip(h, f):
        for c in range(k, -1, -1):
            bills = reach[c] << half
            if c:
                bills |= reach[c - 1] << full
            reach[c] = bills  # viz: add
    every = 0
    for bills in reach:
        every |= bills
    every >>= t
    if not every:
        return -1
    return t + (every & -every).bit_length() - 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, t = data[0], data[1], data[2]
    print(smallest_bill(data[3::2], data[4::2], k, t))


main()
