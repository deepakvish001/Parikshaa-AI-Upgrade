import sys


def count_diff(cur, want):
    # How many cells of the turned stencil differ from the picture.
    n = len(cur)
    return sum(1 for i in range(n) for j in range(n) if cur[i][j] != want[i][j])


def rotate_clockwise(g):
    # In place: transpose (swap g[i][j] and g[j][i]), then reverse each row.
    n = len(g)
    for i in range(n):
        for j in range(i + 1, n):
            g[i][j], g[j][i] = g[j][i], g[i][j]
    for row in g:
        row.reverse()


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cur = [list(data[1 + i]) for i in range(n)]
    want = [list(data[1 + n + i]) for i in range(n)]
    ans = -1
    # Try 0, 90, 180, 270 in this order, so the first match is the smallest turn.
    for step in range(4):
        deg = 90 * step
        diff = count_diff(cur, want)  # viz: check
        if diff == 0:
            ans = deg
            break
        rotate_clockwise(cur)  # viz: turn
    sys.stdout.write(f"{ans}\n")


main()
