import sys


def join_helpers(base, helpers, tickets, keep, scale):
    d = len(base)
    room = 0
    while 100 * room < d * keep:
        room += 1
    kept = []
    for row in helpers:
        left = {j: row[j] - base[j] for j in range(d)}
        chosen = [0] * d
        for _ in range(room):
            best = None
            for j in sorted(left):
                if best is None or abs(left[j]) > abs(left[best]):
                    best = j
            chosen[best] = left.pop(best)
        kept.append(chosen)
    joined, disputed = [], 0
    for j in range(d):
        ups = [(c[j], n) for c, n in zip(kept, tickets) if c[j] > 0]
        downs = [(c[j], n) for c, n in zip(kept, tickets) if c[j] < 0]
        if ups and downs:
            disputed += 1
        up = sum(c * n for c, n in ups)
        down = -sum(c * n for c, n in downs)
        if up == down:
            joined.append(float(base[j]))
            continue
        side = ups if up > down else downs
        joined.append(base[j] + scale * sum(c * n for c, n in side) / sum(n for _, n in side))
    return joined, disputed


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        count, d, keep, scale = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        tickets = [int(x) for x in data[at:at + count]]
        at += count
        rows = []
        for _ in range(count + 1):
            rows.append([int(x) for x in data[at:at + d]])
            at += d
        joined, disputed = join_helpers(rows[0], rows[1:], tickets, keep, scale)
        print(disputed)
        print(" ".join("%.9f" % x for x in joined))


main()
