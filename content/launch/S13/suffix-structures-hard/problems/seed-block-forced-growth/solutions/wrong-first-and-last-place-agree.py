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


def grow_seeds(s, seeds):
    # seeds is a list of (l, r), counted from 1. Return a list of (length, blocks).
    nxt, link, length, ends, order = build_sam(s)
    m = len(link)
    early, late = [len(s)] * m, [-1] * m
    for i, v in enumerate(ends):
        early[v] = late[v] = i
    for v in order[:0:-1]:
        early[link[v]] = min(early[link[v]], early[v])
        late[link[v]] = max(late[link[v]], late[v])
    final = list(range(m))
    blocks = [0] * m
    for v in order[:0:-1]:
        for w in nxt[v].values():
            if early[w] == early[v] + 1 and late[w] == late[v] + 1:
                final[v] = final[w]
                break
        blocks[final[v]] += length[v] - length[link[v]]
    link[0] = 0
    lift = [link]
    while any(lift[-1]):
        up = lift[-1]
        lift.append([up[x] for x in up])
    lift.reverse()
    answer = []
    for l, r in seeds:
        v, size = ends[r - 1], r - l + 1
        for up in lift:
            if length[up[v]] >= size:
                v = up[v]
        answer.append((length[final[v]], blocks[final[v]]))  # viz: seed
    return answer


def main():
    data = sys.stdin.read().split()
    numbers = [int(x) for x in data[3:]]
    seeds = list(zip(numbers[::2], numbers[1::2]))
    print("\n".join(f"{a} {b}" for a, b in grow_seeds(data[2], seeds)))


main()
