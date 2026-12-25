import sys


NEG = -10 ** 18


def best_block(n, g, y, q, l, r, year):
    # g[0..n-1] gains, y[0..n-1] opening years; question i is l[i], r[i], year[i]. Return (ok, best) pairs.
    closed = (NEG, NEG, NEG, NEG)
    left, right, data = [0], [0], [closed]

    def join(a, b):
        at, ap, asuf, ab = a
        bt, bp, bsuf, bb = b
        total = at + bt
        cross = asuf + bp
        if at + bp > ap:
            ap = at + bp
        if bt + asuf > bsuf:
            bsuf = bt + asuf
        if bb > ab:
            ab = bb
        return (total if total > NEG else NEG, ap, bsuf, cross if cross > ab else ab)

    def put(old, lo, hi, pos, value):
        node = len(data)
        left.append(left[old])
        right.append(right[old])
        data.append(value)
        if lo < hi:
            mid = (lo + hi) // 2
            if pos <= mid:
                left[node] = put(left[old], lo, mid, pos, value)
            else:
                right[node] = put(right[old], mid + 1, hi, pos, value)
            data[node] = join(data[left[node]], data[right[node]])
        return node

    order = sorted(range(n), key=lambda i: y[i])
    years = [y[i] for i in order]
    root = [0]
    for i in order:
        x = g[i]
        root.append(put(root[-1], 1, n, i + 1, (x, x, x, x)))

    def read(version, first, last):
        # visit the covering nodes from left to right, keeping the best suffix so far
        suf = best = NEG
        todo = [(version, 1, n)]
        while todo:
            node, lo, hi = todo.pop()
            if not node or (first <= lo and hi <= last):
                total, pre, end, inside = data[node]
                if suf + pre > best:
                    best = suf + pre
                if inside > best:
                    best = inside
                suf = end if end > suf + total else suf + total
                continue
            mid = (lo + hi) // 2
            if last > mid:
                todo.append((right[node], mid + 1, hi))
            if first <= mid:
                todo.append((left[node], lo, mid))
        return best

    answers = []
    for i in range(q):
        version = root[bisect.bisect_right(years, year[i])]
        best = read(version, l[i], r[i])
        answers.append((1, best) if best > NEG // 2 else (0, 0))  # viz: block
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + 2 * n:]
    for ok, best in best_block(n, data[2:2 + n], data[2 + n:2 + 2 * n], q, rest[0::3], rest[1::3], rest[2::3]):
        print(best if ok else "NONE")


import bisect

main()
