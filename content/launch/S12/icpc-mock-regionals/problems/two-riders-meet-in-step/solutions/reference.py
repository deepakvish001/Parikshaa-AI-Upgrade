import sys


def meeting_days(n, roads, asks):
    # roads: (u, v) in day order. asks: (a, b). Return the first day for each, 0 or -1.
    never = 10**9
    par = list(range(n + 1))
    size = [1] * (n + 1)
    link = [never] * (n + 1)
    flip = [0] * (n + 1)
    odd = [never] * (n + 1)
    for day in range(1, len(roads) + 1):
        u, v = roads[day - 1]
        cu, cv = 0, 0
        while par[u] != u:
            cu ^= flip[u]
            u = par[u]
        while par[v] != v:
            cv ^= flip[v]
            v = par[v]
        if u == v:  # viz: open
            if cu == cv and odd[u] == never:
                odd[u] = day
            continue
        if size[u] < size[v]:
            u, v = v, u
        par[v] = u
        size[u] += size[v]
        link[v] = day
        flip[v] = cu ^ cv ^ 1
        if odd[v] != never and odd[u] == never:
            odd[u] = day
    result = []
    for a, b in asks:
        ca, cb, joined = 0, 0, 0
        while a != b:
            if link[a] < link[b]:
                joined = link[a]
                ca ^= flip[a]
                a = par[a]
            elif link[b] < never:
                joined = link[b]
                cb ^= flip[b]
                b = par[b]
            else:
                break
        if a != b:
            result.append(-1)
        elif ca == cb:
            result.append(joined)
        else:
            while odd[a] == never and par[a] != a:
                joined = link[a]
                a = par[a]
            result.append(-1 if odd[a] == never else max(joined, odd[a]))
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    roads = [(data[i], data[i + 1]) for i in range(3, 3 + 2 * m, 2)]
    base = 3 + 2 * m
    asks = [(data[i], data[i + 1]) for i in range(base, base + 2 * q, 2)]
    print("\n".join(map(str, meeting_days(n, roads, asks))))


main()
