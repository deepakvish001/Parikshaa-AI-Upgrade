import sys
import math


def merge_tables(counts, means, variances):
    used = [i for i in range(len(counts)) if counts[i] > 0]
    mean, var, plain = [], [], []
    for j in range(len(means[0])):
        rows = []
        for i in used:
            n, m, v = counts[i], means[i][j], variances[i][j]
            table = [m] * n
            if n > 1:
                far = math.sqrt(v * n / 2)
                table[0] = m - far
                table[1] = m + far
            rows += table
        centre = math.fsum(rows) / len(rows)
        mean.append(centre)
        var.append(math.fsum((x - centre) ** 2 for x in rows) / len(rows))
        plain.append(math.fsum(variances[i][j] for i in used) / len(used))
    share = sum((counts[i] - 1) / counts[i] for i in used) / len(used)
    return mean, var, plain, share


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, d = int(data[at]), int(data[at + 1])
        at += 2
        counts = [int(x) for x in data[at:at + k]]
        at += k
        tables = []
        for _ in range(2):
            rows = []
            for _ in range(k):
                rows.append([float(x) for x in data[at:at + d]])
                at += d
            tables.append(rows)
        mean, var, plain, share = merge_tables(counts, tables[0], tables[1])
        print("%.9f" % share)
        for row in zip(mean, var, plain):
            print("%.9f %.9f %.9f" % row)


main()
