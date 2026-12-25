import sys


def best_relief(load, events):
    # events: (1, i, x, 0) load of feeder i becomes x, (2, l, r, k) question.
    low = -(10**18)

    def leaf(x):
        node = [low] * 16
        node[0] = 0
        node[13] = x
        return node

    def merge(left, right):
        res = [low] * 16
        for a in (0, 8):
            for i in range(4):
                open_end = left[a + i]
                either = left[a + 4 + i]
                if open_end > either:
                    either = open_end
                if either < 0:
                    continue
                for j in range(4 - i):
                    for d in (0, 4):
                        v = either + right[d + j]
                        w = open_end + right[8 + d + j]
                        if w > v:
                            v = w
                        if v > res[a + d + i + j]:
                            res[a + d + i + j] = v
        return res

    n = len(load)
    size = 1
    while size < n:
        size *= 2
    tree = [leaf(0)] * (2 * size)
    for i in range(n):
        tree[size + i] = leaf(load[i])
    for node in range(size - 1, 0, -1):
        tree[node] = merge(tree[2 * node], tree[2 * node + 1])

    answers = []
    for t, a, b, k in events:
        if t == 1:
            node = size + a - 1
            tree[node] = leaf(b)
            node //= 2
            while node:
                tree[node] = merge(tree[2 * node], tree[2 * node + 1])
                node //= 2
            continue
        lo, hi = a - 1 + size, b + size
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
        free, taken = [0, low, low, low], [low] * 4
        for node in first + last[::-1]:
            block = tree[node]
            new_free, new_taken = [low] * 4, [low] * 4
            for i in range(k + 1):
                open_end = free[i]
                either = taken[i] if taken[i] > open_end else open_end
                for j in range(k + 1 - i):
                    t = i + j
                    v = either + block[j]
                    w = open_end + block[8 + j]
                    if w > v:
                        v = w
                    if v > new_free[t]:
                        new_free[t] = v
                    v = either + block[4 + j]
                    w = open_end + block[12 + j]
                    if w > v:
                        v = w
                    if v > new_taken[t]:
                        new_taken[t] = v
            free, taken = new_free, new_taken  # viz: block
        best = max(free[k], taken[k])
        answers.append(best if best >= 0 else -1)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    load = data[2:2 + n]
    rest = data[2 + n:]
    events = [tuple(rest[4 * i:4 * i + 4]) for i in range(q)]
    print("\n".join(map(str, best_relief(load, events))))


main()
