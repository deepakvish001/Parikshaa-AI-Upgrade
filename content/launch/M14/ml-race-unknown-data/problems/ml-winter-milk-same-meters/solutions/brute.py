import sys
import math


def triangle(table):
    """Lower triangle L with L times its transpose equal to the table."""
    d = len(table)
    low = [[0.0] * d for _ in range(d)]
    for a in range(d):
        for b in range(a + 1):
            rest = table[a][b] - sum(low[a][c] * low[b][c] for c in range(b))
            low[a][b] = math.sqrt(max(rest, 1e-9)) if a == b else rest / low[b][b]
    return low


def read_new_season(rows, kind, later, k):
    d = len(rows[0])
    mean = [sum(row[a] for row in rows) / len(rows) for a in range(d)]
    wide = [math.sqrt(sum((row[a] - mean[a]) ** 2 for row in rows) / len(rows)) for a in range(d)]
    use = [a for a in range(d) if wide[a] > 1e-9]
    d = len(use)
    rows = [[(row[a] - mean[a]) / wide[a] for a in use] for row in rows]
    later = [[(row[a] - mean[a]) / wide[a] for a in use] for row in later]
    kinds = range(1, k + 1)
    count = [kind.count(c) for c in kinds]
    mids = [[sum(row[a] for row, y in zip(rows, kind) if y == c) / count[c - 1] for a in range(d)] for c in kinds]
    own = [[[0.0] * d for _ in range(d)] for _ in kinds]
    for row, y in zip(rows, kind):
        off = [v - w for v, w in zip(row, mids[y - 1])]
        for a in range(d):
            for b in range(d):
                own[y - 1][a][b] += off[a] * off[b]
    fit = []
    for c in range(k):
        # five more cans of the common scatter keep a rare kind safe
        table = [[(own[c][a][b] + 5 * sum(o[a][b] for o in own) / len(rows)) / (count[c] + 5) for b in range(d)] for a in range(d)]
        fit.append((mids[c], triangle(table)))
    chance = []
    for row in later:
        logs = []
        for mid, low in fit:
            y, total = [], 0.0
            for a in range(d):
                y.append((row[a] - mid[a] - sum(low[a][b] * y[b] for b in range(a))) / low[a][a])
                total -= y[a] ** 2 / 2 + math.log(low[a][a])
            logs.append(total)
        top = max(logs)
        chance.append([math.exp(v - top) for v in logs])
    share = [1.0 / k] * k
    for _ in range(100):
        total = [0.0] * k
        for row in chance:
            each = [p * q for p, q in zip(row, share)]
            s = sum(each)
            for c in range(k):
                total[c] += each[c] / s
        share = [v / len(later) for v in total]
    names = [max(range(k), key=lambda c: row[c] * share[c]) + 1 for row in chance]
    return share, names


def main():
    lines = [row.split() for row in sys.stdin.read().strip().split("\n")]
    at = 1
    for _ in range(int(lines[0][0])):
        _, _, k, d, n, m = map(int, lines[at])
        at += 1
        old = lines[at:at + n]
        at += n
        later = [list(map(float, row)) for row in lines[at:at + m]]
        at += m
        share, names = read_new_season([list(map(float, row[:d])) for row in old], [int(row[d]) for row in old], later, k)
        print(" ".join("%.6f" % p for p in share))
        print(*names)


main()
