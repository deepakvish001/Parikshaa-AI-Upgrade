import sys


def missing_serial(n, t, s, p, q, x, y):
    # s[1..n] serials, p[2..n] parents; question i is locked as x[i], y[i]. Return the answers.
    top = n + 1
    left, right, low = [0], [0], [0]

    def put(old, lo, hi, pos, value):
        node = len(low)
        left.append(left[old])
        right.append(right[old])
        low.append(value)
        if lo < hi:
            mid = (lo + hi) // 2
            if pos <= mid:
                left[node] = put(left[old], lo, mid, pos, value)
            else:
                right[node] = put(right[old], mid + 1, hi, pos, value)
            a, b = low[left[node]], low[right[node]]
            low[node] = a if a < b else b
        return node

    children = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        children[p[i]].append(i)
    root, depth = [0] * (n + 1), [0] * (n + 1)
    mentions = [[] for _ in range(n + 1)]
    stack = [1]
    while stack:
        v = stack.pop()
        if v < 0:
            mentions[s[-v]].pop()
            continue
        father = p[v]
        depth[v] = depth[father] + 1
        seen = mentions[s[v]]
        seen.append(depth[v])
        root[v] = root[father]
        if len(seen) >= t:
            root[v] = put(root[father], 1, top, s[v], seen[-t])
        stack.append(-v)
        stack.extend(children[v])

    answers = []
    last = 0
    for i in range(q):
        v, m = x[i] ^ last, y[i] ^ last
        limit = depth[v] - m + 1
        node, lo, hi = root[v], 1, top
        while lo < hi:
            mid = (lo + hi) // 2
            if low[left[node]] < limit:
                node, hi = left[node], mid
            else:
                node, lo = right[node], mid + 1
        last = lo
        answers.append(lo)  # viz: unlock
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q, t = data[0], data[1], data[2]
    s = [0] + data[3:3 + n]
    p = [0, 0] + data[3 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    for value in missing_serial(n, t, s, p, q, rest[0::2], rest[1::2]):
        print(value)


main()
