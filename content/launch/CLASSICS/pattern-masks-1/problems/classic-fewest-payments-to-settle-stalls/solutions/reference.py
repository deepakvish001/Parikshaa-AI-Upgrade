import sys


def fewest_payments(n, records):
    # records holds (a, b, x): shop a paid x for shop b. Return the fewest payments.
    balance = [0] * (n + 1)
    for a, b, x in records:
        balance[a] += x
        balance[b] -= x
    open_shops = [v for v in balance if v != 0]
    k = len(open_shops)
    total = [0] * (1 << k)
    groups = [0] * (1 << k)
    for mask in range(1, 1 << k):
        low = mask & -mask
        total[mask] = total[mask ^ low] + open_shops[low.bit_length() - 1]
        top = 0
        rest = mask
        while rest:
            bit = rest & -rest
            if groups[mask ^ bit] > top:
                top = groups[mask ^ bit]
            rest ^= bit
        groups[mask] = top + (total[mask] == 0)  # viz: mask
    return k - groups[-1]


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    records = [tuple(data[i : i + 3]) for i in range(2, 2 + 3 * data[1], 3)]
    print(fewest_payments(data[0], records))


main()
