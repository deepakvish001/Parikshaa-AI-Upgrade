import sys


def repeat_houses(log, k, ls, rs):
    # log[i] is the house of entry i + 1. ls[j], rs[j] are 1-based.
    n = len(log)
    tree = [0] * (n + 1)

    def add(i, v):
        while i <= n:
            tree[i] += v
            i += i & -i

    def total(i):
        s = 0
        while i > 0:
            s += tree[i]
            i -= i & -i
        return s

    ending = [[] for _ in range(n + 1)]
    for j, r in enumerate(rs):
        ending[r].append(j)
    where = {}
    answer = [0] * len(ls)
    for r in range(1, n + 1):
        spots = where.setdefault(log[r - 1], [])
        spots.append(r)  # viz: entry
        m = len(spots)
        if m >= k:
            add(spots[m - k], 1)  # viz: mark
        if m > k:
            add(spots[m - k - 1], -1)
        for j in ending[r]:
            answer[j] = total(r) - total(ls[j] - 1)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q, k = data[0], data[1], data[2]
    rest = data[3 + n:]
    for x in repeat_houses(data[3:3 + n], k, rest[0:2 * q:2], rest[1:2 * q:2]):
        print(x)


main()
