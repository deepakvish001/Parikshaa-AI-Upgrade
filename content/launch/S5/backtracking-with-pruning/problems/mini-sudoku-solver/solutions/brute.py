import sys

sys.setrecursionlimit(10000)

# Brute force: fill the first empty cell in reading order with each digit that does not clash
# with its row, column or box (checked by scanning), and recurse. No used arrays, no ordering.


def ok(g, r, c, d):
    if d in g[r]:
        return False
    if any(g[y][c] == d for y in range(6)):
        return False
    br, bc = r // 2 * 2, c // 3 * 3
    return all(g[y][x] != d for y in range(br, br + 2) for x in range(bc, bc + 3))


def solve(g):
    for i in range(36):
        r, c = divmod(i, 6)
        if g[r][c] == 0:
            for d in range(1, 7):
                if ok(g, r, c, d):
                    g[r][c] = d
                    if solve(g):
                        return True
                    g[r][c] = 0
            return False
    return True


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    g = [[0 if ch == '.' else int(ch) for ch in data[1 + 6 * q + r]] for r in range(6)]
    solve(g)
    out.extend("".join(map(str, row)) for row in g)
print("\n".join(out))
