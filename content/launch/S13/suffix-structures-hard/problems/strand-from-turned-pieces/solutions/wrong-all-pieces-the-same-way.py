import sys


def build_sam(s):
    # State 0 is the empty pattern. ends[i] is the state of the prefix ending at i; order lists states by length.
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
    order = sorted(range(len(nxt)), key=length.__getitem__)
    return nxt, link, length, ends, order


def runs(s, t):
    # run[i]: the longest stretch of t from i that, read backwards, occurs in s.
    nxt, link, length, _, _ = build_sam(s)
    run = [0] * len(t)
    v = size = 0
    for i in range(len(t) - 1, -1, -1):
        ch = t[i]
        while v and ch not in nxt[v]:
            v = link[v]
            size = length[v]
        if ch in nxt[v]:
            v = nxt[v][ch]
            size += 1
        run[i] = size
    return run


def exact_pieces(s, t, k):
    # Return the number of parts of t with cost exactly k.
    m = len(t)
    turned = runs(s, t)
    straight = runs(s[::-1], t)
    ends = []
    for run in (turned, straight):
        far = [i + run[i] for i in range(m)] + [m]
        at = list(range(m + 1))
        step, left = far, k - 1
        while left:
            if left & 1:
                at = [step[x] for x in at]
            step = [step[x] for x in step]
            left >>= 1
        ends.append((at, [far[x] for x in at]))
    (a, b), (c, d) = ends
    return sum(max(b[i], d[i]) - max(a[i], c[i]) for i in range(m))


def main():
    data = sys.stdin.read().split()
    print(exact_pieces(data[3], data[4], int(data[2])))


main()
