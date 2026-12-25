import sys


def flooded_phones(n, k, d, times, phones, queries):
    # times and phones are 0-indexed; queries holds pairs (l, r), 1-based.
    tree = [0] * (n + 1)

    def add(i, v):
        while i <= n:
            tree[i] += v
            i += i & -i

    def total(i):
        s = 0
        while i > 0:
            s += tree[i]
            i &= i - 1
        return s

    ends = [[] for _ in range(n + 1)]
    for j, (l, r) in enumerate(queries):
        ends[r].append((l, j))
    answer = [0] * len(queries)
    where = {}
    mark = {}
    marked = 0
    for r in range(1, n + 1):
        phone = phones[r - 1]
        mine = where.setdefault(phone, [])
        mine.append(r)
        if len(mine) >= k:
            start = mine[-k]
            if times[r - 1] - times[start - 1] <= d:  # viz: push
                if phone in mark:
                    add(mark[phone], -1)
                else:
                    marked += 1
                mark[phone] = start
                add(start, 1)
            elif phone in mark:
                add(mark.pop(phone), -1)
                marked -= 1
        for l, j in ends[r]:
            answer[j] = marked - total(l - 1)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k, d = data[:4]
    log = data[4:4 + 2 * n]
    asks = data[4 + 2 * n:]
    queries = list(zip(asks[0::2], asks[1::2]))
    print(*flooded_phones(n, k, d, log[0::2], log[1::2], queries), sep="\n")


main()
