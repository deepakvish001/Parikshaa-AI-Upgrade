import sys


def house_charges(n, orders, asks):
    # orders[t] is [l, r, x]; asks[k] is [i, a, b]. Return one answer per ask.
    m = len(orders)
    events = [{} for _ in range(m + 1)]
    for k, (i, a, b) in enumerate(asks):
        events[b][i] = (k, i, 1)
        events[a - 1][i] = (k, i, -1)
    tree = [0] * (n + 2)
    out = [0] * len(asks)
    for t in range(1, m + 1):
        left, right, x = orders[t - 1]
        for at, value in ((left, x), (right + 1, -x)):
            while at <= n:
                tree[at] += value
                at += at & -at
        for k, i, sign in events[t].values():
            value, at = 0, i
            while at > 0:
                value += tree[at]
                at -= at & -at
            out[k] += sign * value  # viz: take
    return out


def main():
    d = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = d[0], d[1], d[2]
    orders = [d[k:k + 3] for k in range(3, 3 + 3 * m, 3)]
    start = 3 + 3 * m
    asks = [d[k:k + 3] for k in range(start, start + 3 * q, 3)]
    print("\n".join(map(str, house_charges(n, orders, asks))))


main()
