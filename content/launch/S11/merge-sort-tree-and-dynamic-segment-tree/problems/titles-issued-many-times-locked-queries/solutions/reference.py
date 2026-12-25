import sys
from bisect import bisect_left


def popular_titles(titles, m, asks):
    # asks: locked pairs (x, y). Return the answers in order.
    n = len(titles)
    size = 1
    while size < n:
        size *= 2
    enough = [[] for _ in range(2 * size)]
    more = [[] for _ in range(2 * size)]
    where = {}
    for i, t in enumerate(titles, 1):
        at = where.setdefault(t, [])
        at.append(i)
        k = len(at)
        enough[size + i - 1] = [at[k - m] if k >= m else 0]
        more[size + i - 1] = [at[k - m - 1] if k > m else 0]
    for v in range(size - 1, 0, -1):
        enough[v] = sorted(enough[2 * v] + enough[2 * v + 1])
        more[v] = sorted(more[2 * v] + more[2 * v + 1])

    last, replies = 0, []
    for x, y in asks:
        l, r = x ^ last, y ^ last
        a, b, last = l - 1 + size, r + size, 0
        nodes = []
        while a < b:
            if a & 1:
                nodes.append(a)
                a += 1
            if b & 1:
                b -= 1
                nodes.append(b)
            a //= 2
            b //= 2
        for v in nodes:
            last += len(enough[v]) - bisect_left(enough[v], l)
            last -= len(more[v]) - bisect_left(more[v], l)  # viz: block
        replies.append(last)  # viz: say
    return replies


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q, m = next(data), next(data), next(data)
    titles = [next(data) for _ in range(n)]
    asks = [(next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, popular_titles(titles, m, asks))))


main()
