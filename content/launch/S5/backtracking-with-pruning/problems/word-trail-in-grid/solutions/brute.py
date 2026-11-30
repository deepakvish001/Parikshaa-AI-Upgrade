import sys

# Brute force: list every trail of side-neighbour cells with no repeated cell, up to the longest word
# (at most 10 cells), and collect the strings they spell. Then each word is a set lookup. No pruning:
# every trail is walked, whatever the words are.
data = sys.stdin.read().split()
r, c, q = int(data[0]), int(data[1]), int(data[2])
grid = data[3:3 + r]
words = data[3 + r:3 + r + q]
longest = max(len(w) for w in words)
seen = set()


def walk(i, j, s, used):
    s += grid[i][j]
    seen.add(s)
    if len(s) == longest:
        return
    used.add((i, j))
    for di, dj in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        a, b = i + di, j + dj
        if 0 <= a < r and 0 <= b < c and (a, b) not in used:
            walk(a, b, s, used)
    used.discard((i, j))


for i in range(r):
    for j in range(c):
        walk(i, j, "", set())
print("\n".join("YES" if w in seen else "NO" for w in words))
