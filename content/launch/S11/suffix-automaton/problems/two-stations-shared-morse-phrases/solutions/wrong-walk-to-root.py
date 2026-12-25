import sys


nxt, link, length, mask = [{}], [-1], [0], [0]


def new_state(trans, size, up, marks):
    nxt.append(trans)
    length.append(size)
    link.append(up)
    mask.append(marks)
    return len(length) - 1


def split(p, q, ch):
    clone = new_state(dict(nxt[q]), length[p] + 1, link[q], mask[q])
    while p >= 0 and nxt[p].get(ch) == q:
        nxt[p][ch] = clone
        p = link[p]
    link[q] = clone
    return clone


def extend(last, ch):
    q = nxt[last].get(ch)
    if q is not None:
        if length[q] == length[last] + 1:
            return q
        return split(last, q, ch)
    cur = new_state({}, length[last] + 1, 0, 0)
    p = last
    while p >= 0 and ch not in nxt[p]:
        nxt[p][ch] = cur
        p = link[p]
    if p >= 0:
        q = nxt[p][ch]
        link[cur] = q if length[q] == length[p] + 1 else split(p, q, ch)
    return cur


def shared_counts(events):
    last = [0, 0]
    total = 0
    out = []
    for x, ch in events:
        side = x - 1
        v = last[side] = extend(last[side], ch)
        bit = 1 << side
        while v > 0:
            if not mask[v] & bit:
                mask[v] |= bit
                if mask[v] == 3:
                    total += length[v] - length[link[v]]
            v = link[v]
        out.append(total)
    return out


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    events = [(int(data[1 + 2 * i]), data[2 + 2 * i]) for i in range(q)]
    print("\n".join(map(str, shared_counts(events))))


main()
