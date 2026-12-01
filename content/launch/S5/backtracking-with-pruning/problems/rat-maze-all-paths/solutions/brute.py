import sys

sys.setrecursionlimit(10000)

# Brute force: collect every path in any move order, then sort the strings at the end.
data = sys.stdin.read().split()
n = int(data[0])
grid = data[1:1 + n]
found = []


def walk(r, c, seen, path):
    if (r, c) == (n - 1, n - 1):
        found.append(path)
        return
    for dr, dc, letter in ((0, 1, 'R'), (1, 0, 'D'), (0, -1, 'L'), (-1, 0, 'U')):
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == '1' and (nr, nc) not in seen:
            walk(nr, nc, seen | {(nr, nc)}, path + letter)


if grid[0][0] == '1':
    walk(0, 0, {(0, 0)}, "")
found.sort()
print("\n".join(found + [str(len(found))]))
