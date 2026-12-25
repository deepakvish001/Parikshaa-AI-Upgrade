import sys


def first_days(n, tunnels, trips):
    # tunnels[d - 1] = (u, v) of day d, trips holds (l, r, k). Return the list of answers.
    m = len(tunnels)
    never = m + 1
    up = list(range(n + 1))
    when = [never] * (n + 1)  # the day a root was hung under another root
    many = [1] * (n + 1)
    for day, (u, v) in enumerate(tunnels, 1):
        while up[u] != u:
            u = up[u]
        while up[v] != v:
            v = up[v]
        if u != v:
            if many[u] > many[v]:
                u, v = v, u
            up[u] = v
            many[v] += many[u]
            when[u] = day
    joined = [0] * n
    for i in range(1, n):
        a, b, day = i, i + 1, 0
        while a != b:
            if when[a] > when[b]:
                a, b = b, a
            day = when[a]
            if day == never:
                break
            a = up[a]
        joined[i] = day  # viz: pair
    # version i of the tree counts the days joined[1..i]
    lc, rc, cnt, root = [0], [0], [0], [0]
    for i in range(1, n):
        day, old = joined[i], root[-1]
        root.append(len(cnt))
        lo, hi = 1, never
        while lo < hi:
            cnt.append(cnt[old] + 1)
            mid = (lo + hi) // 2
            if day <= mid:
                lc.append(len(cnt))
                rc.append(rc[old])
                old, hi = lc[old], mid
            else:
                lc.append(lc[old])
                rc.append(len(cnt))
                old, lo = rc[old], mid + 1
        cnt.append(cnt[old] + 1)
        lc.append(0)
        rc.append(0)
    answer = []
    for l, r, k in trips:
        need = r - l - k
        if need <= 0:
            answer.append(0)
            continue
        a, b = root[l - 1], root[r - 1]
        lo, hi = 1, never
        while lo < hi:
            mid = (lo + hi) // 2
            here = cnt[lc[b]] - cnt[lc[a]]
            if need <= here:
                a, b, hi = lc[a], lc[b], mid
            else:
                need -= here
                a, b, lo = rc[a], rc[b], mid + 1
        answer.append(lo if lo < never else -1)
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[:3]
    end = 3 + 2 * m
    tunnels = list(zip(data[3:end:2], data[4:end:2]))
    trips = list(zip(data[end::3], data[end + 1::3], data[end + 2::3]))
    print("\n".join(map(str, first_days(n, tunnels, trips))))


main()
