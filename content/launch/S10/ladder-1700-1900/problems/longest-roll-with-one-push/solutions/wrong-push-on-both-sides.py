import sys


def longest_rolls(h, P, changes):
    n = len(h)
    size = 1
    while size < n:
        size *= 2
    # node: (length, free prefix, prefix, free suffix, suffix, best), counted in steps
    free = (1, 1, 1, 1, 1, 1)
    push = (1, 0, 1, 0, 1, 1)
    wall = (1, 0, 0, 0, 0, 0)

    def leaf(rise):
        if rise <= 0:
            return free
        return push if rise <= P else wall

    def join(a, b):
        al, ap0, ap1, as0, as1, ab = a
        bl, bp0, bp1, bs0, bs1, bb = b
        p0 = al + bp0 if ap0 == al else ap0
        s0 = bl + as0 if bs0 == bl else bs0
        if ap0 == al:
            p1 = al + bp1
        else:
            p1 = al + bp1 if ap1 == al else ap1
        if bs0 == bl:
            s1 = bl + as1
        else:
            s1 = bl + as0 if bs1 == bl else bs1
        return (al + bl, p0, p1, s0, s1, max(ab, bb, as1 + bp0, as0 + bp1))

    d = [h[i + 1] - h[i] for i in range(n - 1)]
    tree = [wall] * (2 * size)
    for i in range(n - 1):
        tree[size + i] = leaf(d[i])
    for i in range(size - 1, 0, -1):
        tree[i] = join(tree[2 * i], tree[2 * i + 1])
    answer = []
    for l, r, x in changes:
        for at, delta in ((l - 2, x), (r - 1, -x)):
            if 0 <= at < n - 1:
                d[at] += delta
                node = size + at
                tree[node] = leaf(d[at])  # viz: step
                node >>= 1
                while node:
                    tree[node] = join(tree[2 * node], tree[2 * node + 1])
                    node >>= 1
        answer.append(tree[1][5] + 1)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, P = data[0], data[1], data[2]
    h = data[3:3 + n]
    rest = data[3 + n:]
    changes = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print("\n".join(map(str, longest_rolls(h, P, changes))))


main()
