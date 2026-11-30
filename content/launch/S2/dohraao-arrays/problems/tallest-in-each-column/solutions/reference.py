import sys


def tallest_rows(g, n, m):
    # For each column, walk down its rows and keep the box row of the tallest; strict > keeps the first.
    ans = []
    for c in range(m):
        best = 0
        for r in range(1, n):
            if g[r][c] > g[best][c]:  # viz: check
                best = r
        ans.append(best + 1)  # viz: pick
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    pos = 2
    for _ in range(n):
        g.append([int(x) for x in data[pos:pos + m]])
        pos += m
    ans = tallest_rows(g, n, m)
    sys.stdout.write(" ".join(map(str, ans)) + "\n")


main()
