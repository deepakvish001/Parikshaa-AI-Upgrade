import sys
from array import array
from random import getrandbits


def kth_hardest(n, tunnels, questions):
    # tunnels: (u, v, w), questions: (c, k). Return the answers.
    values = sorted(set(w for _, _, w in tunnels))
    place = {w: i for i, w in enumerate(values)}
    levels = 0
    while 1 << levels < len(values):
        levels += 1
    MASK = (1 << 62) - 1
    print_of = [getrandbits(62) for _ in values]
    # node 0 is the empty tree; mark is the sum of the fingerprints of all numbers below a node
    room = 2 * (len(tunnels) + 1) * (levels + 1) + 2
    left, right, many = array("i", [0]) * room, array("i", [0]) * room, array("i", [0]) * room
    mark = array("Q", [0]) * room
    used = 1

    def insert(root, spot):
        nonlocal used
        plus = print_of[spot]
        first = used
        for bit in range(levels - 1, -1, -1):
            many[used] = many[root] + 1
            mark[used] = (mark[root] + plus) & MASK
            if spot >> bit & 1:
                left[used] = left[root]
                right[used] = used + 1
                root = right[root]
            else:
                right[used] = right[root]
                left[used] = used + 1
                root = left[root]
            used += 1
        many[used] = many[root] + 1
        mark[used] = (mark[root] + plus) & MASK
        used += 1
        return first

    def better(a, b):
        if b < 0:
            return True
        if mark[a] == mark[b]:
            return False
        for _ in range(levels):
            c, d = right[a], right[b]
            if mark[c] == mark[d]:
                a, b = left[a], left[b]
            else:
                a, b = c, d
        return many[a] < many[b]

    calm = [-1] * (n + 1)  # the best list with the dynamite still there
    blast = [-1] * (n + 1)  # the best list with at most one tunnel blasted
    calm[1] = blast[1] = 0
    for u, v, w in sorted(tunnels):
        if calm[u] >= 0:
            spot = place[w]  # viz: tunnel
            if better(calm[u], blast[v]):
                blast[v] = calm[u]
            for best in (calm, blast):
                before = used
                now = insert(best[u], spot)
                if better(now, best[v]):
                    best[v] = now
                else:
                    used = before

    answers = []
    for c, k in questions:
        at = blast[c]
        if at < 0:
            answers.append(-1)
        elif many[at] < k:
            answers.append(0)
        else:
            spot = 0
            for _ in range(levels):
                hard = many[right[at]]
                if k <= hard:
                    at = right[at]
                    spot = 2 * spot + 1
                else:
                    k -= hard
                    at = left[at]
                    spot = 2 * spot
            answers.append(values[spot])
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[:3]
    cut = 3 + 3 * m
    tunnels = list(zip(data[3:cut:3], data[4:cut:3], data[5:cut:3]))
    print(*kth_hardest(n, tunnels, list(zip(data[cut::2], data[cut + 1::2]))), sep="\n")


main()
