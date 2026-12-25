import sys


def smallest_range(n, radar, links, queries):
    # links holds (u, v, d), queries holds (u, v, k). Return one range for each question.
    far = 1 << 60
    par = list(range(n + 1))
    when = [far] * (n + 1)
    size = [1] * (n + 1)
    times = [[0] for _ in range(n + 1)]
    counts = [[0]] + [[x] for x in radar]
    for u, v, d in sorted(links, key=lambda e: e[2]):
        while par[u] != u:
            u = par[u]
        while par[v] != v:
            v = par[v]
        if u == v:
            continue
        if size[u] < size[v]:
            u, v = v, u
        par[v] = u
        when[v] = d
        size[u] += size[v]
        times[u].append(d)
        counts[u].append(counts[u][-1] + counts[v][-1])
    answers = []
    for u, v, k in queries:
        low = 0
        x, y = u, v
        while x != y:
            if when[x] > when[y]:
                x, y = y, x
            if when[x] == far:
                low = -1
                break
            low = max(low, when[x])
            x = par[x]
        result = -1
        while low >= 0:
            have = counts[x]
            if have[-1] >= k:
                result = max(low, times[x][bisect_left(have, k)])
                break
            if when[x] == far:
                break
            low = max(low, when[x])
            x = par[x]
        answers.append(result)  # viz: ask
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, q = d[0], d[1], d[2]
    radar = d[3:3 + n]
    at = 3 + n
    links = [tuple(d[i:i + 3]) for i in range(at, at + 3 * m, 3)]
    at += 3 * m
    queries = [tuple(d[i:i + 3]) for i in range(at, at + 3 * q, 3)]
    print("\n".join(map(str, smallest_range(n, radar, links, queries))))


from bisect import bisect_left

main()
