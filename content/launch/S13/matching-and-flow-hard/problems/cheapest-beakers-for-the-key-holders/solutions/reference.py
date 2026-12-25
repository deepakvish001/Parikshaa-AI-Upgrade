import sys


def cheapest_beakers(stock, price, keys, need):
    # keys[i] is a string of 0 and 1, need[i] is how many beakers chemist i needs. Return the fewest rupees.
    m = len(stock)
    order = sorted(range(m), key=lambda j: -price[j])  # the most expensive cupboard is bit 0
    short = [0] * (1 << m)       # need of the chemists who can use only this set, minus its stock
    wanted = {}
    for key, q in zip(keys, need):
        wanted[key] = wanted.get(key, 0) + q
    for key, q in wanted.items():
        mask = 0
        for i in range(m):
            if key[order[i]] == "1":
                mask |= 1 << i
        short[mask] = q
    for i in range(m):
        bit = 1 << i
        for mask in range(1 << m):
            if mask & bit:
                short[mask] += short[mask ^ bit]
    have = [0] * (1 << m)
    best = 0
    cost = 0
    for i in range(m):
        before = best
        bit = 1 << i
        for mask in range(bit, 2 * bit):
            have[mask] = have[mask ^ bit] + stock[order[i]]
            best = max(best, short[mask] - have[mask])  # viz: check
        cost += (best - before) * price[order[i]]
    return cost


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    stock = [int(x) for x in data[2:2 + m]]
    price = [int(x) for x in data[2 + m:2 + 2 * m]]
    keys = data[2 + 2 * m::2]
    need = [int(x) for x in data[3 + 2 * m::2]]
    print(cheapest_beakers(stock, price, keys, need))


main()
