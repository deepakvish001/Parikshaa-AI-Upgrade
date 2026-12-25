import sys


def shop_ranking(k, w, time, payer, shop, amount):
    # Return a list of (shop, total, customers) in rank order, at most k long.
    last = {}
    total = {}
    people = {}
    for i in range(len(time)):
        key = (payer[i], shop[i], amount[i])
        fresh = key not in last or time[i] - last[key] > w
        last[key] = time[i]
        if fresh:
            s = shop[i]
            total[s] = total.get(s, 0) + amount[i]  # viz: count
            people.setdefault(s, set()).add(payer[i])
    order = sorted(total, key=lambda s: (-total[s], -len(people[s]), s))
    return [(s, total[s], len(people[s])) for s in order[:k]]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, w = d[:3]
    time = d[3::4]
    payer = d[4::4]
    shop = d[5::4]
    amount = d[6::4]
    for row in shop_ranking(k, w, time, payer, shop, amount):
        print(*row)


main()
