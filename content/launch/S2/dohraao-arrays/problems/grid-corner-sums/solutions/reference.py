import sys


def corner_sum(g):
    # Add up the corner cells of the grid g, each corner cell once.
    n = len(g)
    m = len(g[0])
    rows = [0] if n == 1 else [0, n - 1]
    cols = [0] if m == 1 else [0, m - 1]
    total = 0
    for r in rows:
        for c in cols:
            total += g[r][c]  # viz: add
    return total  # viz: done


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        g = []
        for r in range(n):
            g.append([int(x) for x in data[pos:pos + m]])
            pos += m
        out.append(str(corner_sum(g)))
    sys.stdout.write("\n".join(out) + "\n")


main()
