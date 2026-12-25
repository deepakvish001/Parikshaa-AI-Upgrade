import sys


def street_bills(n, rate, ops):
    # ops[k] is [1, l, r, x] or [2, l, r]. Return the answers of the type 2 messages.
    cost = [0] * (n + 1)
    for i in range(n):
        cost[i + 1] = cost[i] + rate[i]
    times = [0] * (n + 1)
    less = [0] * (n + 1)

    def add(tree, at, value):
        while at <= n:
            tree[at] += value
            at += at & -at

    def bill(i):
        a = b = 0
        at = i
        while at > 0:
            a += times[at]
            b += less[at]
            at -= at & -at
        return a * cost[i] - b

    out = []
    for op in ops:
        if op[0] == 1:
            _, l, r, x = op
            add(times, l, x)
            add(times, r + 1, -x)
            add(less, l, x * cost[l - 1])
            add(less, r + 1, -x * cost[r])  # viz: order
        else:
            _, l, r = op
            out.append(bill(r) - bill(l - 1))  # viz: ask
    return out


def main():
    d = list(map(int, sys.stdin.buffer.read().split()))
    n, q = d[0], d[1]
    rate = d[2:2 + n]
    ops = []
    at = 2 + n
    for _ in range(q):
        size = 4 if d[at] == 1 else 3
        ops.append(d[at:at + size])
        at += size
    print("\n".join(map(str, street_bills(n, rate, ops))))


main()
