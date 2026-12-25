import sys


def count_orders(n, B, price):
    # return how many non-empty orders cost at most B when the costliest dish is free
    half = n // 2
    count = 0
    cheap = [0]
    top = [0]
    for p in price[:half]:
        count += sum(1 for s, m in zip(cheap, top) if s + p - max(m, p) <= B)
        cheap += [s + p for s in cheap]
        top += [max(m, p) for m in top]
    cheap.sort()
    dear = [(0, 0)]  # (bill without the costliest, total)
    for p in price[half:]:
        dear += [(bill + total - bill + p - max(total - bill, p), total + p) for bill, total in dear]
    for bill, total in dear[1:]:
        fit = bisect.bisect_right(cheap, B - bill)
        count += fit  # viz: match
    return count


def main():
    data = sys.stdin.read().split()
    n, B = int(data[0]), int(data[1])
    price = [int(x) for x in data[2:]]
    print(count_orders(n, B, price))


import bisect
main()
