import sys


def fold_rates(shop, back, fold, m):
    rates = []
    for i in range(len(shop)):
        rows = ones = mine = mine_ones = 0
        for k in range(len(shop)):
            if fold[k] == fold[i]:
                continue
            rows += 1
            ones += back[k]
            if shop[k] == shop[i]:
                mine += 1
                mine_ones += back[k]
        mu = ones / rows
        if mine == 0:
            rates.append(mu)
        else:
            rates.append((mine_ones + m * mu) / (mine + m))
    return rates


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m = data[at:at + 2]
        at += 2
        shop = data[at:at + n]
        back = data[at + n:at + 2 * n]
        fold = data[at + 2 * n:at + 3 * n]
        at += 3 * n
        print(" ".join("%.6f" % x for x in fold_rates(shop, back, fold, m)))


main()
