import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        b, n, d, k = [int(v) for v in data[at:at + 4]]
        at += 4
        marks = [table(n, d) for _ in range(b)]
        weights = [table(d, k) for _ in range(b)]
        value = table(b, k)
        for c in range(b):
            row = []
            for i in range(n):
                final = 0.0
                for s in range(k):
                    skill = 0.0
                    for p in range(d):
                        skill += marks[c][i][p] * weights[c][p][s]
                    final += value[c][s] * skill
                row.append("%.4f" % (final + 0.0))
            print(" ".join(row))


main()
