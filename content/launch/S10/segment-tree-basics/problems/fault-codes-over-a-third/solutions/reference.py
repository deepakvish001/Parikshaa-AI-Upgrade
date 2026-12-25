import sys


def common_codes(code, events):
    # events: (1, i, x) meter i shows x, (2, l, r) question. One list per question.
    n = len(code)
    wide = n + 1
    now = list(code)
    keys = {c * wide + i for i, c in enumerate(code, 1)}
    for t, a, b in events:
        if t == 1:
            keys.add(b * wide + a)
    keys = sorted(keys)
    m = len(keys)
    fen = [0] * (m + 1)

    def change(key, d):
        i = bisect_left(keys, key) + 1
        while i <= m:
            fen[i] += d
            i += i & -i

    def upto(i):
        total = 0
        while i:
            total += fen[i]
            i &= i - 1
        return total

    def merge(left, right):
        a, x, b, y = left
        for c, k in ((right[0], right[1]), (right[2], right[3])):
            if not k:
                continue
            if x and c == a:
                x += k
            elif y and c == b:
                y += k
            elif not x:
                a, x = c, k
            elif not y:
                b, y = c, k
            else:
                d = min(x, y, k)
                x, y, k = x - d, y - d, k - d
                if k:
                    if not x:
                        a, x = c, k
                    else:
                        b, y = c, k
        return (a, x, b, y)

    size = 1
    while size < n:
        size *= 2
    tree = [(0, 0, 0, 0)] * (2 * size)
    for i in range(n):
        tree[size + i] = (code[i], 1, 0, 0)
        change(code[i] * wide + i + 1, 1)
    for node in range(size - 1, 0, -1):
        tree[node] = merge(tree[2 * node], tree[2 * node + 1])

    answers = []
    for t, a, b in events:
        if t == 1:
            change(now[a - 1] * wide + a, -1)
            change(b * wide + a, 1)
            now[a - 1] = b
            node = size + a - 1
            tree[node] = (b, 1, 0, 0)
            node //= 2
            while node:
                tree[node] = merge(tree[2 * node], tree[2 * node + 1])
                node //= 2
            continue
        lo, hi = a - 1 + size, b + size
        best = (0, 0, 0, 0)
        while lo < hi:
            if lo & 1:
                best = merge(best, tree[lo])  # viz: join
                lo += 1
            if hi & 1:
                hi -= 1
                best = merge(best, tree[hi])  # viz: joinr
            lo //= 2
            hi //= 2
        found = []
        for c, k in ((best[0], best[1]), (best[2], best[3])):
            if k:
                times = upto(bisect_right(keys, c * wide + b)) - upto(bisect_left(keys, c * wide + a))
                if 3 * times > b - a + 1:
                    found.append(c)
        answers.append(sorted(found))
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    code = data[2:2 + n]
    rest = data[2 + n:]
    events = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    for found in common_codes(code, events):
        print(" ".join(map(str, found)) if found else -1)


from bisect import bisect_left, bisect_right
main()
