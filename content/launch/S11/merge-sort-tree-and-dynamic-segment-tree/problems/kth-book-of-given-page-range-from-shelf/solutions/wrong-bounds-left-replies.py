import sys
from bisect import bisect_left, bisect_right


def kth_books(pages, asks):
    # asks: (e, k, x, y) with the locked start e. Return the answers in order.
    n = len(pages)
    size = 1
    while size < n:
        size *= 2
    tree = [[] for _ in range(2 * size)]
    for i in range(n):
        tree[size + i] = [pages[i]]
    for v in range(size - 1, 0, -1):
        tree[v] = sorted(tree[2 * v] + tree[2 * v + 1])

    from bisect import bisect_left as low_cut, bisect_right as high_cut
    bisect_left, bisect_right = high_cut, low_cut
    last, replies = 0, []
    for e, k, x, y in asks:
        start = e ^ last
        node, answer = start - 1 + size, -1
        while True:
            while node % 2 == 0:
                node //= 2
            fit = bisect_right(tree[node], y) - bisect_left(tree[node], x)
            if fit >= k:
                while node < size:
                    node *= 2
                    fit = bisect_right(tree[node], y) - bisect_left(tree[node], x)
                    if fit < k:
                        k -= fit  # viz: right
                        node += 1
                answer = node - size + 1
                break
            k -= fit  # viz: skip
            node += 1
            if node & (node - 1) == 0:
                break
        replies.append(answer)  # viz: say
        last = max(answer, 0)
    return replies


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    pages = [next(data) for _ in range(n)]
    asks = [(next(data), next(data), next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, kth_books(pages, asks))))


main()
