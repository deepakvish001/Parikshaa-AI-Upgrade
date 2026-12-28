import sys


def sell_or_wait(offers, sacks, days, fee, scrap):
    worth = [scrap * j for j in range(sacks + 1)]
    line = 0.0
    for _ in range(days):
        today = [0.0]
        for j in range(1, sacks + 1):
            refuse = worth[j] - fee * j
            after_sale = worth[j - 1] - fee * (j - 1)
            total = 0.0
            for price in offers:
                total += max(refuse, price + after_sale)
            today.append(total / len(offers))
            line = refuse - after_sale
        worth = today
    return worth[sacks], line


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        k, sacks, days, fee, scrap = data[at:at + 5]
        at += 5
        offers = data[at:at + k]
        at += k
        print("%.6f %.6f" % sell_or_wait(offers, sacks, days, fee, scrap))


main()
