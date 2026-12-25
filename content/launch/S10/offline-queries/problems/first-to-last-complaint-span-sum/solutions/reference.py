import sys


def total_span(log, ls, rs):
    # log[i] is the house of entry i + 1. ls[j], rs[j] are 1-based.
    n = len(log)
    tree = [0] * (n + 1)

    def total(i):
        s = 0
        while i > 0:
            s += tree[i]
            i -= i & -i
        return s

    ending = [[] for _ in range(n + 1)]
    for j, r in enumerate(rs):
        ending[r].append(j)
    last = {}
    answer = [0] * len(ls)
    for r in range(1, n + 1):
        p = last.get(log[r - 1], 0)  # viz: entry
        last[log[r - 1]] = r
        if p:
            i, gap = p, r - p  # viz: gap
            while i <= n:
                tree[i] += gap
                i += i & -i
        for j in ending[r]:
            answer[j] = total(r) - total(ls[j] - 1)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    for x in total_span(data[2:2 + n], rest[0:2 * q:2], rest[1:2 * q:2]):
        print(x)


main()
