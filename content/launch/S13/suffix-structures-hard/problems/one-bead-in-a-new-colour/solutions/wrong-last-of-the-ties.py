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


def best_bead(s):
    # Return (bead, variety), the bead counted from 1.
    n = len(s)
    _, link, length, ends, order = build_sam(s)
    first = [n] * len(link)
    last = [-1] * len(link)
    for i in range(n):
        first[ends[i]] = last[ends[i]] = i
    opens = [0] * (n + 2)
    closes = [0] * (n + 2)
    distinct = 0
    for v in order[:0:-1]:
        up, a, b = link[v], first[v], last[v]
        distinct += length[v] - length[up]
        short = max(length[up], b - a)
        if short < length[v]:
            # lengths short + 1 .. length[v] are lost for the beads b - l + 1 .. a
            opens[b - length[v] + 1] += 1
            opens[b - short + 1] -= 1
            closes[a + 1] += length[v] - short
        if a < first[up]:
            first[up] = a
        if b > last[up]:
            last[up] = b
    bead = variety = opened = lost = 0
    for i in range(n):
        opened += opens[i]
        lost += opened - closes[i]
        total = distinct - lost + (i + 1) * (n - i)  # viz: paint
        if total >= variety:
            bead, variety = i + 1, total
    return bead, variety


def main():
    data = sys.stdin.read().split()
    print(*best_bead(data[1]))


main()
