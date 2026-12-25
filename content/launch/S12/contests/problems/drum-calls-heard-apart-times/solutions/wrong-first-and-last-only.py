import sys
from bisect import bisect_left, insort


def count_calls(s, k):
    n = len(s)
    nxt, link, size, sets = [{}], [-1], [0], [[]]
    last = 0
    for i, ch in enumerate(s):
        cur = len(size)
        nxt.append({})
        link.append(0)
        size.append(size[last] + 1)
        sets.append([i + 1])
        p = last
        while p >= 0 and ch not in nxt[p]:
            nxt[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = nxt[p][ch]
            if size[q] == size[p] + 1:
                link[cur] = q
            else:
                clone = len(size)
                nxt.append(dict(nxt[q]))
                link.append(link[q])
                size.append(size[p] + 1)
                sets.append([])
                while p >= 0 and nxt[p].get(ch) == q:
                    nxt[p][ch] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        last = cur

    def fits(ends, length):
        return ends[-1] - ends[0] >= (k - 1) * length
        at, have = ends[0], 1
        while have < k:
            j = bisect_left(ends, at + length)
            if j == len(ends):
                return False
            at = ends[j]
            have += 1
        return True

    buckets = [[] for _ in range(n + 1)]
    for v in range(1, len(size)):
        buckets[size[v]].append(v)
    total = 0
    for length in range(n, 0, -1):
        for v in buckets[length]:
            ends = sets[v]  # viz: group
            short = size[link[v]] + 1
            long = min(size[v], n // k)
            if len(ends) >= k and short <= long and fits(ends, short):
                low, high = short, long
                while low < high:
                    mid = (low + high + 1) // 2
                    if fits(ends, mid):
                        low = mid
                    else:
                        high = mid - 1
                total += low - short + 1
            up = link[v]
            if up:
                big = sets[up]
                if len(big) < len(ends):
                    big, ends = ends, big
                for x in ends:
                    insort(big, x)
                sets[up] = big
    return total


def main():
    data = sys.stdin.read().split()
    print(count_calls(data[1], int(data[0])))


main()
