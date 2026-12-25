import sys


TOP = 10 ** 9
LOG = 15


def crowded_codes(n, c, p, q, u, v, k):
    # c[1..n] codes, p[2..n] parents; question i is u[i], v[i], k[i]. Return a list of code lists.
    left, right, num = [0], [0], [0]
    root, depth = [0] * (n + 1), [0] * (n + 1)
    up = [[0] * (n + 1) for _ in range(LOG)]
    for i in range(1, n + 1):
        father = p[i]
        up[0][i] = father if father else 1
        for bit in range(1, LOG):
            up[bit][i] = up[bit - 1][up[bit - 1][i]]
        depth[i] = depth[father] + 1
        old, value = root[father], c[i]
        root[i] = len(num)
        lo, hi = 1, TOP
        while True:
            node = len(num)
            num.append(num[old] + 1)
            left.append(left[old])
            right.append(right[old])
            if lo == hi:
                break
            mid = (lo + hi) // 2
            if value <= mid:
                left[node], old, hi = node + 1, left[old], mid
            else:
                right[node], old, lo = node + 1, right[old], mid + 1

    def meet(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        steps = depth[a] - depth[b]
        for bit in range(LOG):
            if steps >> bit & 1:
                a = up[bit][a]
        if a == b:
            return a
        for bit in range(LOG - 1, -1, -1):
            if up[bit][a] != up[bit][b]:
                a, b = up[bit][a], up[bit][b]
        return up[0][a]

    answers = []
    for i in range(q):
        a, b, share = u[i], v[i], k[i]
        m = meet(a, b)
        size = depth[a] + depth[b] - 2 * depth[m] + 1
        need = size // share
        found = []
        stack = [(root[a], root[b], root[m], root[p[m]], 1, TOP)]
        while stack:
            x, y, z, w, lo, hi = stack.pop()
            if lo == hi:
                found.append(lo)
                continue
            mid = (lo + hi) // 2
            if num[right[x]] + num[right[y]] - num[right[z]] - num[right[w]] > need:
                stack.append((right[x], right[y], right[z], right[w], mid + 1, hi))
            if num[left[x]] + num[left[y]] - num[left[z]] - num[left[w]] > need:
                stack.append((left[x], left[y], left[z], left[w], lo, mid))
        answers.append(found)  # viz: route
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    c = [0] + data[2:2 + n]
    p = [0, 0] + data[2 + n:1 + 2 * n]
    rest = data[1 + 2 * n:]
    for found in crowded_codes(n, c, p, q, rest[0::3], rest[1::3], rest[2::3]):
        print(len(found), *found)


main()
