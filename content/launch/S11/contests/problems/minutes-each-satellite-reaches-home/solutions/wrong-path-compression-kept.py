import sys
from bisect import bisect_left


def minutes_online(n, t, gateways, links):
    # links is a list of (u, v, l, r). Return the list of online minutes of satellites 1..n.
    cuts = {1, t + 1}
    for u, v, l, r in links:
        cuts.add(l)
        cuts.add(r + 1)
    cuts = sorted(cuts)
    pieces = len(cuts) - 1
    node = [[] for _ in range(4 * pieces)]

    def place(i, lo, hi, a, b, link):
        if b <= lo or hi <= a:
            return
        if a <= lo and hi <= b:
            node[i].append(link)
            return
        mid = (lo + hi) // 2
        place(2 * i, lo, mid, a, b, link)
        place(2 * i + 1, mid, hi, a, b, link)

    for u, v, l, r in links:
        place(1, 0, pieces, bisect_left(cuts, l), bisect_left(cuts, r + 1), (u, v))

    up = list(range(n + 1))
    size = [1] * (n + 1)
    home = [0] * (n + 1)
    credit = [0] * (n + 1)
    for g in gateways:
        home[g] = 1
    clock = 0

    def find(x):
        while up[x] != x:
            up[x] = up[up[x]]
            x = up[x]
        return x

    def walk(i, lo, hi):
        nonlocal clock
        done = []
        for u, v in node[i]:
            a, b = find(u), find(v)
            if a == b:
                continue
            if size[a] < size[b]:
                a, b = b, a
            old, child = home[a], home[b]
            both = old | child
            credit[a] += (old - both) * clock
            credit[b] += (child - both) * clock - credit[a]
            up[b] = a
            size[a] += size[b]
            home[a] = both
            done.append((a, b, old))  # viz: join
        if hi - lo == 1:
            clock += cuts[hi] - cuts[lo]  # viz: pass
        else:
            mid = (lo + hi) // 2
            walk(2 * i, lo, mid)
            walk(2 * i + 1, mid, hi)
        for a, b, old in reversed(done):
            both = home[a]
            credit[b] += credit[a] + (both - home[b]) * clock
            credit[a] += (both - old) * clock
            up[b] = b
            size[a] -= size[b]
            home[a] = old

    walk(1, 0, pieces)
    return [credit[x] + home[x] * clock for x in range(1, n + 1)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, t = data[:4]
    gateways = data[4:4 + s]
    it = iter(data[4 + s:])
    links = list(zip(it, it, it, it))
    print(*minutes_online(n, t, gateways, links))


main()
