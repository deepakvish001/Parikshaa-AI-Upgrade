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


from bisect import insort


def fair_patterns(s):
    # Return the number of different fair patterns.
    n = len(s)
    _, link, length, size, start, place = build_sam(s)
    m = len(link)
    line = [0] * n
    for i, p in enumerate(place):
        line[p] = i
    heavy = [0] * m
    for v in range(1, m):
        up = link[v]
        if not heavy[up] or size[v] > size[heavy[up]]:
            heavy[up] = v

    def inner_pairs(ends, need):
        # How many pairs, without the outer one, are at least `need` apart?
        lo, hi = 0, (len(ends) - 1) // 2
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if ends[-1 - mid] - ends[mid] >= need:
                lo = mid
            else:
                hi = mid - 1
        return lo

    answer = 0
    for top in range(1, m):
        if size[top] == 1 or link[top] and heavy[link[top]] == top:
            continue
        path = [top]
        while heavy[path[-1]]:
            path.append(heavy[path[-1]])
        ends = []  # sorted ends of the current state
        while path:
            v = path.pop()
            down, a, b = heavy[v], start[v], start[v] + size[v]
            new = line[a:start[down]] + line[start[down] + size[down]:b] if down else line[a:b]
            if len(new) < 30:
                for e in new:
                    insort(ends, e)
            else:
                ends += new
                ends.sort()
            if size[v] > 1:
                short, long = length[link[v]], length[v]
                half = len(ends) // 2
                gap = ends[-half] - ends[half - 1]
                skip = 1 if len(ends) % 2 and short == 0 else 0
                answer += max(0, min(long, gap) - short - skip)
    return answer


def main():
    data = sys.stdin.read().split()
    print(fair_patterns(data[1]))


main()
