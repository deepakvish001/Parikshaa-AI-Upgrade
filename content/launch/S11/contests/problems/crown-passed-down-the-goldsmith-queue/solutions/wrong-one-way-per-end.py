import sys


def chain(n, smith, ends):
    from bisect import bisect_left, bisect_right
    mod = 1000000007
    skills = sorted(set(x[0] for x in smith))
    size = 1
    while size < len(skills):
        size *= 2
    reach = [[] for _ in range(2 * size)]
    place = [None] * n
    for i in sorted(range(n), key=lambda k: smith[k][0] + smith[k][1]):
        s, r = smith[i][0], smith[i][1]
        node = size + bisect_left(skills, s)
        at = []
        while node:
            at.append((node, len(reach[node])))
            reach[node].append(s + r)
            node >>= 1
        place[i] = at
    top = [[0] * (len(x) + 1) for x in reach]
    num = [[0] * (len(x) + 1) for x in reach]
    answer, routes = 0, 0
    for j in range(n):
        s, r, d, v = smith[j]
        lo = bisect_left(skills, s - d) + size
        hi = bisect_right(skills, s) + size
        nodes = []
        while lo < hi:
            if lo & 1:
                nodes.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                nodes.append(hi)
            lo >>= 1
            hi >>= 1
        best, ways = 0, 0
        for node in nodes:
            line = reach[node]
            k = len(line) - bisect_left(line, s)
            t, c = top[node], num[node]
            while k:
                if t[k] > best:
                    best, ways = t[k], c[k]
                elif t[k] == best:
                    ways = max(ways, c[k])
                k &= k - 1
        total = best + v
        ends[j] = total
        ways = ways % mod if best else 1  # viz: take
        if total > answer:
            answer, routes = total, ways
        elif total == answer:
            routes = (routes + ways) % mod
        for node, p in place[j]:
            t, c = top[node], num[node]
            m = len(reach[node])
            k = m - p
            while k <= m:
                if total > t[k]:
                    t[k], c[k] = total, ways
                elif total == t[k]:
                    c[k] = (c[k] + ways) % mod
                k += k & -k
    return answer, routes


def best_crown(n, smith):
    # smith[i] = (s, r, d, v) in queue order. Return (total, best routes modulo 1000000007, goldsmiths in all of them).
    ahead, behind = [0] * n, [0] * n
    answer, routes = chain(n, smith, ahead)
    mirrored = [(100001 - s, d, r, v) for s, r, d, v in reversed(smith)]
    chain(n, mirrored, behind)
    behind.reverse()
    spans = sorted((ahead[i] - smith[i][3], ahead[i]) for i in range(n) if ahead[i] + behind[i] - smith[i][3] == answer)
    must, far = 0, 0
    for k, (a, b) in enumerate(spans):
        if a >= far and (k + 1 == len(spans) or spans[k + 1][0] >= b):
            must += 1
        far = max(far, b)
    return answer, routes, must


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    it = iter(data[1:1 + 4 * n])
    smith = list(zip(it, it, it, it))
    print(*best_crown(n, smith))


main()
