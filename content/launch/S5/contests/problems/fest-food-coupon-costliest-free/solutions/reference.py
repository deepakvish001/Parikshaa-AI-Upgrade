import sys


def count_orders(n, B, price):
    # return how many non-empty orders cost at most B when the costliest dish is free
    price = sorted(price)
    half = n // 2
    count = 0
    cheap = [0]
    for p in price[:half]:
        # p is the costliest dish of every new set, so the set costs the old sum
        count += sum(1 for s in cheap if s <= B)
        cheap += [s + p for s in cheap]
    cheap.sort()
    dear = [(0, 0)]  # (bill without the costliest, total)
    for p in price[half:]:
        dear += [(total, total + p) for bill, total in dear]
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
