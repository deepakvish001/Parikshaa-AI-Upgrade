import sys


def rhythm_counts(s, ks):
    # s: the recording; ks: a list of rhythms. Return one count for each.
    nxt, link, length = [{}], [-1], [0]
    place, common, times = [-1], [0], [0]

    def state(size, edges, up):
        nxt.append(edges)
        link.append(up)
        length.append(size)
        place.append(-1)
        common.append(0)
        times.append(0)
        return len(length) - 1

    last = 0
    for i, ch in enumerate(s):
        cur = state(length[last] + 1, {}, 0)
        place[cur], times[cur] = i, 1
        p = last
        while p >= 0 and ch not in nxt[p]:
            nxt[p][ch] = cur
            p = link[p]
        if p >= 0:
            x = nxt[p][ch]
            if length[x] == length[p] + 1:
                link[cur] = x
            else:
                y = state(length[p] + 1, dict(nxt[x]), link[x])
                while p >= 0 and nxt[p].get(ch) == x:
                    nxt[p][ch] = y
                    p = link[p]
                link[x] = link[cur] = y
        last = cur

    n = len(s)
    total = [0] * (n + 1)
    for v in sorted(range(1, len(length)), key=length.__getitem__, reverse=True):
        up = link[v]
        if times[v] > 1:
            total[common[v]] += length[v] - length[up]  # viz: state
        if up:
            if place[up] < 0:
                place[up], common[up] = place[v], common[v]
            else:
                common[up] = gcd(common[up], common[v], abs(place[up] - place[v]))
            times[up] += times[v]
    total = [0] * (n + 1)
    seen = {}
    cur = 0
    for i, ch in enumerate(s):
        cur = nxt[cur][ch]
        v = cur
        while v:
            if v in seen:
                first, g, c = seen[v]
                seen[v] = (first, gcd(g, i - first), c + 1)
            else:
                seen[v] = (i, 0, 1)
            v = link[v]
    for v, (first, g, c) in seen.items():
        if c > 1:
            total[g] += length[v] - length[link[v]]
    memo = {}
    out = []
    for k in ks:
        if k not in memo:
            memo[k] = sum(total[k::k])
        out.append(memo[k])
    return out


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    print("\n".join(map(str, rhythm_counts(data[0], list(map(int, data[2:2 + q]))))))


from math import gcd

main()
