import sys
from bisect import bisect_left, bisect_right

sys.setrecursionlimit(10000)


def widest_gaps(s, books, moves):
    # books: (room, number); moves: (u, v, a, b). Return (gap of u, gap of v) for every move.
    vals = sorted(number for _, number in books)
    top = len(vals) - 1
    left, right, low, high, gap = [0], [0], [0], [0], [0]

    def node():
        for part in (left, right, low, high, gap):
            part.append(0)
        return len(left) - 1

    def pull(v):
        x, y = left[v], right[v]
        if x and y:
            low[v], high[v] = low[x], high[y]
            gap[v] = max(gap[x], gap[y], low[y] - high[x])
        else:
            c = x or y
            low[v], high[v], gap[v] = low[c], high[c], gap[c]

    def add(v, lo, hi, i):
        if not v:
            v = node()
        if lo == hi:
            low[v] = high[v] = vals[i]
            return v
        mid = (lo + hi) // 2
        if i <= mid:
            left[v] = add(left[v], lo, mid, i)
        else:
            right[v] = add(right[v], mid + 1, hi, i)
        pull(v)
        return v

    def split(v, lo, hi, a, b):
        if not v or b < lo or hi < a:
            return v, 0
        if a <= lo and hi <= b:
            return 0, v  # viz: cut
        mid = (lo + hi) // 2
        w = node()
        left[v], left[w] = split(left[v], lo, mid, a, b)
        right[v], right[w] = split(right[v], mid + 1, hi, a, b)
        kept = taken = 0
        if left[v] or right[v]:
            pull(v)
            kept = v
        if left[w] or right[w]:
            pull(w)
            taken = w
        return kept, taken

    def merge(v, w):
        if not v or not w:
            return v or w
        left[v] = merge(left[v], left[w])
        right[v] = merge(right[v], right[w])
        pull(v)
        return v

    root = [0] * (s + 1)
    for room, number in books:
        root[room] = add(root[room], 0, top, bisect_left(vals, number))
    replies = []
    for u, v, a, b in moves:
        first, last = bisect_left(vals, a), bisect_right(vals, b) - 1
        if first <= last:
            root[u], piece = split(root[u], 0, top, first, last)
            root[v] = merge(root[v], piece)
        replies.append((gap[root[u]], gap[root[v]]))  # viz: say
    return replies


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, s, q = next(data), next(data), next(data)
    books = [(next(data), next(data)) for _ in range(n)]
    moves = [(next(data), next(data), next(data), next(data)) for _ in range(q)]
    print("\n".join(f"{x} {y}" for x, y in widest_gaps(s, books, moves)))


main()
