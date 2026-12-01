import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    # every slant (i - j fixed) starts in column 0 or in row 0:
    # (n - 1, 0), ..., (0, 0), then (0, 1), ..., (0, m - 1)
    starts = [(i, 0) for i in range(n - 1, -1, -1)] + [(0, j) for j in range(1, m)]
    done = 0
    for si, sj in starts:
        k = min(n - si, m - sj)   # cells on this slant
        vals = sorted(g[si + t][sj + t] for t in range(k))
        for t in range(k):
            g[si + t][sj + t] = vals[t]
        done += 1   # viz: slant
    out = []
    for i in range(n):
        out.append(" ".join(map(str, g[i])))   # viz: row
    sys.stdout.write("\n".join(out) + "\n")


main()
