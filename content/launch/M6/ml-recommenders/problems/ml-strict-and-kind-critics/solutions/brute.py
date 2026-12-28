import sys


def own_average(row):
    given = [x for x in row if x]
    return sum(given) / len(given) if given else None


def likeness(a, b, mean_a, mean_b):
    top = left = right = 0.0
    for x, y in zip(a, b):
        if x and y:
            top += (x - mean_a) * (y - mean_b)
            left += (x - mean_a) ** 2
            right += (y - mean_b) ** 2
    if left == 0 or right == 0:
        return 0.0
    return round(top / (left ** 0.5 * right ** 0.5), 9)


def guess(rows, means, everyone, u, f, k):
    if means[u] is None:
        return everyone
    useful = []
    for v in range(len(rows)):
        if v != u and rows[v][f]:
            s = likeness(rows[u], rows[v], means[u], means[v])
            if s > 0:
                useful.append((-s, v))
    useful.sort()
    useful = useful[:k]
    value = means[u]
    if useful:
        weight = sum(-s for s, _ in useful)
        value += sum(-s * (rows[v][f] - means[v]) for s, v in useful) / weight
    return min(5.0, max(1.0, value))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, q, k = data[at:at + 4]
        at += 4
        rows = [data[at + i * m:at + i * m + m] for i in range(n)]
        at += n * m
        means = [own_average(row) for row in rows]
        everyone = own_average([x for row in rows for x in row])
        out = []
        for _ in range(q):
            out.append(guess(rows, means, everyone, data[at], data[at + 1], k))
            at += 2
        print(" ".join("%.8f" % x for x in out))


main()
