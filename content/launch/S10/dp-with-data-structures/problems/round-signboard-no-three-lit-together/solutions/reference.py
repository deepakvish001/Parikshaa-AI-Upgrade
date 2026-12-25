import sys


def best_earnings(n, a, p, w):
    # a is 0-based; change j sets panel p[j] (1-based) to w[j]. Return the list of answers.
    low = -(1 << 60)

    def leaf(x):
        return (0, x, low, 0, low, x, 0, low, low)

    def join(s, t):
        a0, a1, a2, b0, b1, b2, c0, c1, c2 = s
        d0, d1, d2, e0, e1, e2, f0, f1, f2 = t
        return (
            max(a0 + d0, a1 + e0, a2 + f0), max(a0 + d1, a1 + e1, a2 + f1), max(a0 + d2, a1 + e2, a2 + f2),
            max(b0 + d0, b1 + e0, b2 + f0), max(b0 + d1, b1 + e1, b2 + f1), max(b0 + d2, b1 + e2, b2 + f2),
            max(c0 + d0, c1 + e0, c2 + f0), max(c0 + d1, c1 + e1, c2 + f1), max(c0 + d2, c1 + e2, c2 + f2),
        )

    size = 1
    while size < n:
        size *= 2
    same = (0, low, low, low, 0, low, low, low, 0)
    tree = [same] * (2 * size)
    for i in range(n):
        tree[size + i] = leaf(a[i])
    for node in range(size - 1, 0, -1):
        tree[node] = join(tree[2 * node], tree[2 * node + 1])

    answers = []
    for panel, rate in zip(p, w):
        node = size + panel - 1
        tree[node] = leaf(rate)  # viz: set
        node >>= 1
        while node:
            tree[node] = join(tree[2 * node], tree[2 * node + 1])
            node >>= 1
        root = tree[1]
        answers.append(max(root[0], root[4], root[8]))  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:n + 2]]
    rest = [int(x) for x in data[n + 2:n + 2 + 2 * q]]
    print(*best_earnings(n, a, rest[0::2], rest[1::2]), sep="\n")


main()
