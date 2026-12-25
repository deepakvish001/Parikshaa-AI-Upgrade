import sys


TOP = 10 ** 9
LOG = 15


def register_kth(q, t, v, x, y, z):
    # order o: kind t[o], edition v[o], other numbers x[o], y[o], z[o]. Return the answers of kind 3.
    left, right, num = [0], [0], [0]

    def add(old, value):
        top = len(num)
        lo, hi = 1, TOP
        while True:
            node = len(num)
            num.append(num[old] + 1)
            left.append(left[old])
            right.append(right[old])
            if lo == hi:
                return top
            mid = (lo + hi) // 2
            if value <= mid:
                left[node], old, hi = node + 1, left[old], mid
            else:
                right[node], old, lo = node + 1, right[old], mid + 1

    up = [[0] for _ in range(LOG)]
    depth, root, end = [0], [0], [0]

    def ancestor(node, level):
        steps = depth[node] - level
        for bit in range(LOG):
            if steps >> bit & 1:
                node = up[bit][node]
        return node

    answers = []
    for o in range(q):
        here = end[v[o]]
        if t[o] == 1:
            up[0].append(here)
            for bit in range(1, LOG):
                up[bit].append(up[bit - 1][up[bit - 1][-1]])
            depth.append(depth[here] + 1)
            root.append(add(root[here], x[o]))
            end.append(len(depth) - 1)
        elif t[o] == 2:
            end.append(ancestor(here, depth[here] - x[o]))
        else:
            high = root[ancestor(here, y[o])]
            low = root[ancestor(here, x[o] - 1)]
            k = z[o]
            lo, hi = 1, TOP
            while lo < hi:
                mid = (lo + hi) // 2
                count = num[left[high]] - num[left[low]]
                if k <= count:
                    high, low, hi = left[high], left[low], mid
                else:
                    k -= count
                    high, low, lo = right[high], right[low], mid + 1
            answers.append(lo)  # viz: report
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    q = next(data)
    t, v, x, y, z = [0] * q, [0] * q, [0] * q, [0] * q, [0] * q
    for o in range(q):
        t[o], v[o], x[o] = next(data), next(data), next(data)
        if t[o] == 3:
            y[o], z[o] = next(data), next(data)
    for value in register_kth(q, t, v, x, y, z):
        print(value)


main()
