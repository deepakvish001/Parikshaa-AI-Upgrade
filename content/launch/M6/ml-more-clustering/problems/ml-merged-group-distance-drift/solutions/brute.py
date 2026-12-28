import sys


def join_heights(table):
    groups = [[i] for i in range(len(table))]
    heights = []
    while len(groups) > 1:
        best = None
        for x in range(len(groups)):
            for y in range(x):
                total = sum(table[a][b] for a in groups[x] for b in groups[y])
                mean = total / (len(groups[x]) * len(groups[y]))
                if best is None or mean < best[0]:
                    best = (mean, x, y)
        mean, x, y = best
        heights.append(mean)
        joined = groups[x] + groups[y]
        groups = [g for i, g in enumerate(groups) if i not in (x, y)] + [joined]
    return heights


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        at += 1
        table = [data[at + i * n:at + i * n + n] for i in range(n)]
        at += n * n
        print(" ".join("%.6f" % h for h in join_heights(table)))


main()
