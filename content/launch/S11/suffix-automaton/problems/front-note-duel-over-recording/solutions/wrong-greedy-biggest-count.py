import sys


def build(s):
    nxt, link, length, count = [{}], [-1], [0], [0]
    ends = []
    last = 0
    for ch in s:
        cur = len(length)
        nxt.append({})
        length.append(length[last] + 1)
        link.append(0)
        count.append(1)
        p = last
        while p >= 0 and ch not in nxt[p]:
            nxt[p][ch] = cur
            p = link[p]
        if p >= 0:
            q = nxt[p][ch]
            if length[p] + 1 == length[q]:
                link[cur] = q
            else:
                clone = len(length)
                nxt.append(dict(nxt[q]))
                length.append(length[p] + 1)
                link.append(link[q])
                count.append(0)
                while p >= 0 and nxt[p].get(ch) == q:
                    nxt[p][ch] = clone
                    p = link[p]
                link[q] = clone
                link[cur] = clone
        last = cur
        ends.append(cur)
    return link, length, count, ends


def duel_scores(s, rounds):
    link, length, count, ends = build(s)
    total = len(length)
    order = sorted(range(1, total), key=length.__getitem__, reverse=True)
    top = [0] * total
    best_count = {}
    for v in order:
        up = link[v]
        count[up] += count[v]
    for v in order:
        up = link[v]
        if (length[v] - length[up]) % 2:
            got = count[v] - top[v]
        else:
            got = top[v]
        if count[v] > best_count.get(up, 0):
            best_count[up] = count[v]
            top[up] = got
    jumps = [[max(x, 0) for x in link]]
    while (1 << len(jumps)) <= len(s):
        prev = jumps[-1]
        jumps.append([prev[x] for x in prev])
    jumps.reverse()
    out = []
    for l, r in rounds:
        size = r - l + 1
        v = ends[r - 1]
        for row in jumps:
            u = row[v]
            if length[u] >= size:
                v = u
        odd = (length[v] - size) % 2
        out.append(count[v] - top[v] if odd else top[v])  # viz: round
    return out


def main():
    data = sys.stdin.read().split()
    s = data[0]
    q = int(data[1])
    rounds = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(q)]
    print("\n".join(map(str, duel_scores(s, rounds))))


main()
