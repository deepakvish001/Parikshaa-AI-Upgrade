import sys


def rope_bills(n, depth, changes):
    # depth[1..n]; changes is a list of (x, y). Return the list of answers.
    INF = 10**15
    order = sorted(range(1, n + 1), key=depth.__getitem__)
    pair = [0] * (n + 1)
    for i, who in enumerate(order):
        pair[who] = i // 2
    line = [depth[who] for who in order]
    base = sum(line[1::2])
    half = n // 2
    gap = [line[2 * t + 2] - line[2 * t + 1] for t in range(half - 1)] + [INF]
    size = 1
    while size < half:
        size *= 2
    # a part (a, b, c, d): cheapest with the gap before it closed or taken, and its last gap closed or taken
    tree = [(0, INF, INF, 0)] * (2 * size)

    def glue(left, right):
        a, b, c, d = left
        e, f, g, h = right
        return (min(a + e, b + g), min(a + f, b + h), min(c + e, d + g), min(c + f, d + h))

    for t in range(half):
        tree[size + t] = (0, gap[t], 0, gap[t])
    for v in range(size - 1, 0, -1):
        tree[v] = glue(tree[2 * v], tree[2 * v + 1])
    broken = [0] * half
    bills = []
    for x, y in changes:
        t = pair[x]
        if pair[y] == t:
            broken[t] ^= 1
            tree[size + t] = (INF if broken[t] else 0, gap[t], 0, gap[t])
            v = (size + t) // 2
            while v:
                tree[v] = glue(tree[2 * v], tree[2 * v + 1])
                v //= 2
        extra = tree[1][0]
        bills.append(base + extra if extra < INF else -1)  # viz: day
    return bills


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    n, q = data[:2]
    depth = [0] + data[2:n + 2]
    changes = list(zip(data[n + 2::2], data[n + 3::2]))
    print("\n".join(map(str, rope_bills(n, depth, changes))))


main()
