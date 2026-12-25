import sys


def build_sam(s):
    # State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + size[v] - 1 in one
    # common order; place[i] is the place of the prefix that ends at bead i.
    nxt, link, length, ends = [{}], [-1], [0], []
    last = 0
    for ch in s:
        cur = len(nxt)
        nxt.append({})
        length.append(length[last] + 1)
        link.append(0)
        p = last
        while p >= 0 and ch not in nxt[p]:
            nxt[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = nxt[p][ch]
            if length[q] == length[p] + 1:
                link[cur] = q
            else:
                clone = cur + 1
                nxt.append(nxt[q].copy())
                length.append(length[p] + 1)
                link.append(link[q])
                while p >= 0 and nxt[p].get(ch) == q:
                    nxt[p][ch] = clone
                    p = link[p]
                link[q] = link[cur] = clone
        ends.append(cur)
        last = cur
    m = len(nxt)
    order = sorted(range(m), key=length.__getitem__)
    size, start = [0] * m, [0] * m
    for v in ends:
        size[v] = 1
    free = size[:]
    for v in order[:0:-1]:
        size[link[v]] += size[v]
    for v in order[1:]:
        up = link[v]
        start[v] = free[up]
        free[up] += size[v]
        free[v] += start[v]
    return nxt, link, length, size, start, [start[v] for v in ends]


def suffix_order(text):
    # place[i]: position of the prefix ending at atom i when equal endings stand together.
    # gap[p]: length of the common ending of the prefixes at positions p - 1 and p.
    _, link, length, _, start, place = build_sam(text)
    gap = [0] * len(text)
    for v in range(1, len(link)):
        if start[v] != start[link[v]]:
            gap[start[v]] = length[link[v]]
    return place, gap


def longest_rod(s, t, g):
    # Return the largest |X| + |Y|.
    n, m = len(s), len(t)
    total = n + m + 2
    place, gap = suffix_order("|" + s + "{" + t)
    place2, gap2 = suffix_order((s + "{" + t + "|")[::-1])
    first = [False] * total  # does this position of the second order belong to s?
    at = [-1] * total  # the second position of the point at each first position
    for i in range(n + 1):
        r = place2[total - 1 - i]
        at[place[i]] = r
        first[r] = True
    for j in range(m - g + 1):
        at[place[n + 1 + j]] = place2[m - g - j]
    points, depth, low = [], [], total  # depth[p]: common ending of points p - 1 and p
    for p in range(total):
        low = min(low, gap[p])
        if at[p] >= 0:
            points.append(at[p])
            depth.append(low)
            low = total
    size = len(points)
    table, w = [gap2], 1  # range minimum over the second order
    while 2 * w <= total:
        table.append(list(map(min, table[-1], table[-1][w:])))
        w *= 2
    left, right, stack = [0] * size, [0] * size, []  # tree of the cuts, the smallest depth on top
    for p in range(1, size):
        while stack and depth[stack[-1]] > depth[p]:
            left[p] = stack.pop()
        if stack:
            right[stack[-1]] = p
        stack.append(p)
    before, after, common = [-1] * total, [-1] * total, [0] * total
    best = 0
    jobs = [(0, size, stack[0])]
    while jobs:
        lo, hi, p = jobs.pop()
        a = -1
        for b in sorted(points[lo:hi]):
            before[b] = a
            if a >= 0:
                after[a] = b
                k = (b - a).bit_length() - 1
                common[b] = min(table[k][a + 1], table[k][b + 1 - (1 << k)])
            a = b
        after[a] = -1
        while p:
            if p - lo <= hi - p:
                x, y, inner, outer = lo, p, left[p], right[p]
                lo = p
            else:
                x, y, inner, outer = p, hi, right[p], left[p]
                hi = p
            d = depth[p]
            for r in points[x:y]:
                a, b = before[r], after[r]
                if a >= 0:
                    after[a] = b
                    if first[a] != first[r] and d + common[r] > best:
                        best = d + common[r]
                if b >= 0:
                    before[b] = a
                    if first[b] != first[r] and d + common[b] > best:
                        best = d + common[b]
                    if common[r] < common[b]:
                        common[b] = common[r]
            if inner:
                jobs.append((x, y, inner))
            p = outer  # viz: cut
    return best


def main():
    data = sys.stdin.read().split()
    print(longest_rod(data[0], data[1], int(data[2])))


main()
