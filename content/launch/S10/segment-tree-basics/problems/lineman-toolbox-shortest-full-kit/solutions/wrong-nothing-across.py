import sys


def shortest_kits(b, kit, events):
    # events: (1, i, x) box of pole i becomes x, (2, l, r) question.
    full = (1 << b) - 1
    none = 10**9

    def leaf(x):
        # (length, best, starts, ends); a list holds (set, length) where the set grows
        grow = [(x, 1)] if x else []
        return (1, 1 if x == full else none, grow, grow)

    def chain(near, far, shift):
        have = near[-1][0] if near else 0
        if have == full or not far:
            return near
        out = near[:]
        for mask, length in far:
            if mask | have != have:
                have |= mask
                out.append((have, shift + length))
        return out

    def cross(lsuf, rpre, best):
        # shortest stretch made of an end of the left part and a start of the right part
        if lsuf and rpre and lsuf[0][1] + rpre[0][1] < best:
            most = rpre[-1][0]
            if lsuf[-1][0] | most != full:
                return best
            j = len(rpre) - 1
            for mask, length in lsuf:
                if mask | most != full:
                    continue
                while j and mask | rpre[j - 1][0] == full:
                    j -= 1
                if length + rpre[j][1] < best:
                    best = length + rpre[j][1]
        return best

    def join(left, right):
        llen, lbest, lpre, lsuf = left
        rlen, rbest, rpre, rsuf = right
        best = lbest if lbest < rbest else rbest
        if llen == 1 or rlen == 1:
            best = cross(lsuf, rpre, best)
        return (llen + rlen, best, chain(lpre, rpre, llen), chain(rsuf, lsuf, rlen))

    n = len(kit)
    size = 1
    while size < n:
        size *= 2
    tree = [leaf(0)] * (2 * size)
    for i in range(n):
        tree[size + i] = leaf(kit[i])
    for node in range(size - 1, 0, -1):
        tree[node] = join(tree[2 * node], tree[2 * node + 1])

    answers = []
    for t, x, y in events:
        if t == 1:
            node = size + x - 1
            tree[node] = leaf(y)
            node //= 2
            while node:
                tree[node] = join(tree[2 * node], tree[2 * node + 1])
                node //= 2
            continue
        lo, hi = x - 1 + size, y + size
        first, last = [], []
        while lo < hi:
            if lo & 1:
                first.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                last.append(hi)
            lo //= 2
            hi //= 2
        best, ends = none, []
        for node in first + last[::-1]:
            length, inside, starts, tail = tree[node]
            best = cross(ends, starts, inside if inside < best else best)
            ends = chain(tail, ends, length)  # viz: block
        answers.append(best if best < none else -1)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, b = data[:3]
    kit = data[3:3 + n]
    rest = data[3 + n:]
    events = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    print("\n".join(map(str, shortest_kits(b, kit, events))))


main()
