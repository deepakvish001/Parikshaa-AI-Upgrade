import sys

sys.setrecursionlimit(10000)

# Bug: the moves are tried in the order R, D, L, U ("right and down first, the corner is
# down-right"), and the paths are printed in the order they are found, without a sort.
# Every path is found, but R comes before D and L here, so the list is not in dictionary order.
MOVES = [(0, 1, 'R'), (1, 0, 'D'), (0, -1, 'L'), (-1, 0, 'U')]

n = 0
grid = []
visited = []


def find_paths(r, c, path, out):
    if r == n - 1 and c == n - 1:
        out.append("".join(path))
        return
    for dr, dc, letter in MOVES:
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == '1' and not visited[nr][nc]:
            visited[nr][nc] = True
            path.append(letter)
            find_paths(nr, nc, path, out)
            path.pop()
            visited[nr][nc] = False


def main():
    global n, grid, visited
    data = sys.stdin.read().split()
    n = int(data[0])
    grid = data[1:1 + n]
    visited = [[False] * n for _ in range(n)]
    out = []
    if grid[0][0] == '1':
        visited[0][0] = True
        find_paths(0, 0, [], out)
    out.append(str(len(out)))
    sys.stdout.write("\n".join(out) + "\n")


main()
