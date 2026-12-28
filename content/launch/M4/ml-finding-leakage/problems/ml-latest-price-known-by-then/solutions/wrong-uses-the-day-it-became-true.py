import sys
import numpy as np


def known_prices(item, start, typed, price, bill_item, bill_day, default):
    n = len(item)
    by_rule = np.lexsort((typed, start))
    rank = np.empty(n, dtype=np.int64)
    rank[by_rule] = np.arange(n)
    names, code = np.unique(item, return_inverse=True)
    typed = start
    order = np.lexsort((typed, code))
    group = code[order]
    best = np.maximum.accumulate(group * n + rank[order]) % n
    span = 1 + max(int(typed.max()), int(bill_day.max()))
    key = group * span + typed[order]
    want = np.minimum(np.searchsorted(names, bill_item), len(names) - 1)
    seen = np.searchsorted(key, want * span + bill_day, side="right") - 1
    known = (names[want] == bill_item) & (seen >= 0)
    known &= group[seen] == want
    return np.where(known, price[by_rule[best[seen]]], default)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, default = (int(v) for v in data[at:at + 3])
        at += 3
        rows = data[at:at + 4 * n].reshape(n, 4).copy()
        at += 4 * n
        bills = data[at:at + 2 * q].reshape(q, 2).copy()
        at += 2 * q
        out = known_prices(rows[:, 0], rows[:, 1], rows[:, 2], rows[:, 3], bills[:, 0], bills[:, 1], default)
        print(" ".join("%d" % v for v in out))


main()
