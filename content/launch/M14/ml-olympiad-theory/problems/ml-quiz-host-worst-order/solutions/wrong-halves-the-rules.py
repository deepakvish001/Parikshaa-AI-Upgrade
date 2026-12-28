import sys
import numpy as np


def unavoidable_price(table, price):
    rules = np.unique(table, axis=0)
    ones = [sum(1 << i for i, v in enumerate(column) if v) for column in rules.T.tolist()]
    questions = list(zip(ones, price.tolist()))
    known = {}

    def value(rest):
        if rest & (rest - 1) == 0:
            return 0
        if rest in known:
            return known[rest]
        worst = 0
        for one, cost in questions:
            yes = rest & one
            if yes == 0 or yes == rest:
                continue
            a, b = value(yes), value(rest ^ yes)
            worst = max(worst, min(max(a, cost + b), max(b, cost + a)))
        known[rest] = worst
        return worst

    return (len(rules).bit_length() - 1) * int(price.max())


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        r, n = int(data[at]), int(data[at + 1])
        price = data[at + 2:at + 2 + n].copy()
        at += 2 + n
        table = data[at:at + r * n].reshape(r, n).copy()
        at += r * n
        print(int(unavoidable_price(table, price)))


main()
