import sys


def surplus_stretches(n, L, balance):
    # balance[0] is day 1. Return the number of good periods.
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + balance[i]
    values = sorted(set(total))
    place = {v: i + 1 for i, v in enumerate(values)}
    rank = [place[v] for v in total]
    size = len(values)
    tree = [0] * (size + 1)
    found = 0
    for j in range(L, n + 1):
        at = rank[j - L]
        while at <= size:
            tree[at] += 1
            at += at & -at
        at = rank[j] - 1
        while at > 0:
            found += tree[at]
            at -= at & -at
        end = j  # viz: day
    return found


def main():
    d = list(map(int, sys.stdin.buffer.read().split()))
    n = d[0]
    print(surplus_stretches(n, d[1], d[2:2 + n]))


main()
