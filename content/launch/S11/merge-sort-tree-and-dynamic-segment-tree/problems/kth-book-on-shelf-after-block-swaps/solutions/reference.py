import sys
from bisect import bisect_left


def kth_on_shelf(n, events):
    # events: (1, l, r) or (2, k). Return the answers of the events of type 2.
    edges = {1, n + 1}
    for e in events:
        if e[0] == 1:
            edges.add(e[1])
            edges.add(e[2] + 1)
    edges = sorted(edges)
    m = len(edges) - 1
    on = [0] * (4 * m)
    mark = [0] * (4 * m)

    def build(v, lo, hi):
        on[v] = edges[hi] - edges[lo]
        if hi - lo > 1:
            mid = (lo + hi) // 2
            build(2 * v, lo, mid)
            build(2 * v + 1, mid, hi)

    def flip(v, lo, hi, a, b):
        if a <= lo and hi <= b:
            mark[v] ^= 1
            on[v] = edges[hi] - edges[lo] - on[v]  # viz: whole
            return
        mid = (lo + hi) // 2
        if a < mid:
            flip(2 * v, lo, mid, a, b)
        if b > mid:
            flip(2 * v + 1, mid, hi, a, b)
        inside = on[2 * v] + on[2 * v + 1]
        on[v] = edges[hi] - edges[lo] - inside if mark[v] else inside

    build(1, 0, m)
    replies = []
    for e in events:
        if e[0] == 1:
            flip(1, 0, m, bisect_left(edges, e[1]), bisect_left(edges, e[2] + 1))
            continue
        k, v, lo, hi, turned = e[1], 1, 0, m, 0
        if k > on[1]:
            replies.append(-1)
            continue
        while hi - lo > 1:
            turned ^= mark[v]
            mid = (lo + hi) // 2
            left = on[2 * v]
            if turned:
                left = edges[mid] - edges[lo] - left
            if k <= left:
                v, hi = 2 * v, mid
            else:
                k -= left
                v, lo = 2 * v + 1, mid
        replies.append(edges[lo] + k - 1)  # viz: found
    return replies


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    events = []
    for _ in range(q):
        if next(data) == 1:
            events.append((1, next(data), next(data)))
        else:
            events.append((2, next(data)))
    print("\n".join(map(str, kth_on_shelf(n, events))))


main()
