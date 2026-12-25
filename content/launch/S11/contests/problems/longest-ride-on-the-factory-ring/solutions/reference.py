import sys


def longest_rides(m, p, changes):
    # p[i] is the start bay of nozzle i+1. changes is a list of (i, y). Return one K per change.
    size = 1
    while size < m:
        size *= 2
    count = [0] * m
    for bay in p:
        count[bay - 1] += 1

    def leaf(v):
        up = v if v > 0 else 0
        return (v, up, up, up)

    def join(a, b):
        s, pre, suf, best = a
        t, pre2, suf2, best2 = b
        if s + pre2 > pre:
            pre = s + pre2
        if t + suf > suf2:
            suf2 = t + suf
        if best2 > best:
            best = best2
        cross = a[2] + pre2
        if cross > best:
            best = cross
        return (s + t, pre, suf2, best)

    tree = [leaf(0)] * (2 * size)
    for x in range(m):
        tree[size + x] = leaf(count[x] - 1)
    for node in range(size - 1, 0, -1):
        tree[node] = join(tree[2 * node], tree[2 * node + 1])

    def move(x, d):
        count[x] += d
        node = size + x
        tree[node] = leaf(count[x] - 1)
        node //= 2
        while node:
            new = join(tree[2 * node], tree[2 * node + 1])  # viz: up
            if new == tree[node]:
                break
            tree[node] = new
            node //= 2

    start = list(p)
    answers = []
    for i, y in changes:
        move(start[i - 1] - 1, -1)
        move(y - 1, 1)
        start[i - 1] = y
        total, pre, suf, best = tree[1]
        answers.append(max(best, pre + suf))  # viz: ans
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    m, n, q = int(data[0]), int(data[1]), int(data[2])
    p = [int(x) for x in data[3:3 + n]]
    changes = [(int(data[k]), int(data[k + 1])) for k in range(3 + n, 3 + n + 2 * q, 2)]
    print("\n".join(map(str, longest_rides(m, p, changes))))


main()
