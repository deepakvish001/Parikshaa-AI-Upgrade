import sys


def beyond_luck(table):
    k = len(table)
    rows, cols = [0] * k, [0] * k
    total = same = 0
    for i in range(k):
        for j in range(k):
            v = table[i][j]
            total += v
            rows[i] += v
            cols[j] += v
            if i == j:
                same += v
    top = same * total - sum(r * c for r, c in zip(rows, cols))
    luck = total * total - sum(r * c for r, c in zip(rows, cols))
    left = total * total - sum(r * r for r in rows)
    right = total * total - sum(c * c for c in cols)
    kappa = top / luck if luck else 0.0
    mcc = top / (left ** 0.5 * right ** 0.5) if left and right else 0.0
    return same / total, kappa, mcc


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        k = data[at]
        at += 1
        table = [data[at + i * k:at + (i + 1) * k] for i in range(k)]
        at += k * k
        print("%.6f %.6f %.6f" % beyond_luck(table))


main()
