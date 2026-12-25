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


def dust_places(s, designs):
    # Return the number of places with a dusty copy for each design.
    n = len(s)
    nxt, _, _, size, start, place = build_sam(s)
    nxt2, _, _, size2, start2, place2 = build_sam(s[::-1])
    # Point e: a prefix ends before bead e, and a suffix starts at bead e (touch) or at bead e + 1 (gap).
    touch, gap = [-1] * n, [-1] * n
    for e in range(1, n):
        touch[place[e - 1]] = place2[n - 1 - e]
        if e + 1 < n:
            gap[place[e - 1]] = place2[n - 2 - e]
    one, two = [[] for _ in range(n + 1)], [[] for _ in range(n + 1)]
    for k, p in enumerate(designs):
        many = len(p)
        front, v = [0], 0  # states of the prefixes of p
        for ch in p:
            v = nxt[v].get(ch, 0)
            if not v:
                break
            front.append(v)
        back, v = [0], 0  # states of the suffixes of p
        for ch in reversed(p):
            v = nxt2[v].get(ch, 0)
            if not v:
                break
            back.append(v)
        for j in range(max(1, many + 1 - len(back)), min(many, len(front))):
            u, w = front[j], back[many - j]
            lo, hi = start2[w], start2[w] + size2[w]
            one[start[u]].append((lo, hi, k, -1))  # viz: split
            one[start[u] + size[u]].append((lo, hi, k, 1))
            if j + 1 < many and j + 1 < len(front):
                u = front[j + 1]
                two[start[u]].append((lo, hi, k, 1))
                two[start[u] + size[u]].append((lo, hi, k, -1))
    answer = [0] * len(designs)
    for points, events in (gap, one), (touch, two):
        tree = [0] * (n + 1)
        for x in range(n + 1):
            for lo, hi, k, sign in events[x]:
                inside = 0
                while hi > lo:
                    inside += tree[hi]
                    hi &= hi - 1
                while lo > hi:
                    inside -= tree[lo]
                    lo &= lo - 1
                answer[k] += sign * inside
            if x < n and points[x] >= 0:
                y = points[x] + 1
                while y <= n:
                    tree[y] += 1
                    y += y & -y
    return answer


def main():
    data = sys.stdin.read().split()
    print("\n".join(map(str, dust_places(data[0], data[2:]))))


main()
