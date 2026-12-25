import sys


def price_of(cost, value):
    total = 0
    for _ in range(19):
        total += cost[value % 10]
        value //= 10
    return total


def up_to(cost, limit, k):
    offset = 171
    dp = {(0, 1): [0] * 343}
    dp[(0, 1)][offset] = 1
    found = 0
    while limit:
        top, limit = limit % 10, limit // 10
        add, k = k % 10, k // 10
        after = {}
        for (carry, fits), row in dp.items():  # viz: state
            for digit in range(10):
                total = digit + add + carry
                over = 1 if total >= 10 else 0
                still = 1 if digit < top or (digit == top and fits) else 0
                delta = cost[total - 10 * over] - cost[digit]
                target = after.get((over, still))
                if target is None:
                    target = after[(over, still)] = [0] * 343
                ends_here = digit > 0 and (limit > 0 or still)
                tail = price_of(cost, k + over) if ends_here else 0
                for diff, ways in enumerate(row):
                    if ways:
                        target[diff + delta] += ways
                        if ends_here and diff + delta + tail < offset:
                            found += ways
        dp = after
    return found


def cheaper_boats(cost, lo, hi, k):
    # cost[d] is the price of digit d. Count x in lo..hi with price(x + k) < price(x).
    return up_to(cost, hi, k) - up_to(cost, lo - 1, k)


def main():
    data = sys.stdin.read().split()
    cost = [int(v) for v in data[:10]]
    lo, hi, k = int(data[10]), int(data[11]), int(data[12])
    print(cheaper_boats(cost, lo, hi, k))


main()
