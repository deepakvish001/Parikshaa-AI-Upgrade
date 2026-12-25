import sys

sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
n = int(data[0])
grid = data[1:1 + n]
out = []


def walk(r, c, path, cells):
    # Any walk of open cells up to n * n - 1 moves; repeated cells are only checked at the food.
    if r == n - 1 and c == n - 1:
        if len(set(cells)) == len(cells):
            out.append(path)
        return
    if len(path) >= n * n - 1:
        return
    for dr, dc, letter in ((1, 0, 'D'), (0, -1, 'L'), (0, 1, 'R'), (-1, 0, 'U')):
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == '1':
            walk(nr, nc, path + letter, cells + [(nr, nc)])


if grid[0][0] == '1':
    walk(0, 0, "", [(0, 0)])
for p in out:
    print(p)
print(len(out))
