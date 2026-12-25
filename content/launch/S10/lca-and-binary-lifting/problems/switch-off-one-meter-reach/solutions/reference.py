import sys


def reach_after_one_off(n, parent, tests):
    # tests holds (l, r). Return a list with the smallest spread of each test.
    depth = [0] * (n + 1)
    size = [1] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    for i in range(n, 1, -1):
        size[parent[i]] += size[i]
    place = [0] * (n + 1)
    free = [1] * (n + 1)
    node_at = [1] * n
    above = [0] * n
    for i in range(2, n + 1):
        p = parent[i]
        place[i] = free[p]
        free[p] += size[i]
        free[i] = place[i] + 1
        node_at[place[i]] = i
        above[place[i]] = place[p]
    low = [above]
    for k in range(1, n.bit_length()):
        half = 1 << (k - 1)
        low.append(list(map(min, low[-1][:-half], low[-1][half:])))

    def distance(a, b):
        if a == b:
            return 0
        x, y = place[a], place[b]
        if x > y:
            x, y = y, x
        k = (y - x).bit_length() - 1
        row = low[k]
        first, second = row[x + 1], row[y - (1 << k) + 1]
        top = node_at[first if first < second else second]
        return depth[a] + depth[b] - 2 * depth[top]

    def join(one, two):
        best = one if one[0] >= two[0] else two
        for a in one[1:]:
            for b in two[1:]:
                d = distance(a, b)
                if d > best[0]:
                    best = (d, a, b)
        return best

    table = [[(0, i, i) for i in range(1, n + 1)]]
    for k in range(1, n.bit_length()):
        half = 1 << (k - 1)
        table.append([join(a, b) for a, b in zip(table[-1], table[-1][half:])])

    def block(l, r):
        if l > r:
            return None
        k = (r - l + 1).bit_length() - 1
        return join(table[k][l - 1], table[k][r - (1 << k)])

    def without(l, r, off):
        left, right = block(l, off - 1), block(off + 1, r)
        if left is None:
            return right[0]
        if right is None:
            return left[0]
        return join(left, right)[0]

    answers = []
    for l, r in tests:
        _, a, b = block(l, r)
        answers.append(min(without(l, r, a), without(l, r, b)))  # viz: test
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    rest = data[n + 1:]
    tests = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, reach_after_one_off(n, parent, tests))))


main()
