import sys


def first_max_index(row):
    best_c = 0
    for c in range(1, len(row)):
        if row[c] > row[best_c]:
            best_c = c
    return best_c


# Wrong: the rows are right, but the overall compare uses >=, so when two rows share the top
# score the later row wins. The task asks for the first one in row-major order.
def overall_best(g, cols):
    best_r = 0
    best_c = cols[0]
    for r in range(1, len(g)):
        c = cols[r]
        if g[r][c] >= g[best_r][best_c]:
            best_r = r
            best_c = c
    return best_r, best_c


data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m: 2 + (r + 1) * m]] for r in range(n)]
cols = [first_max_index(row) for row in g]
out = [f"{g[r][cols[r]]} {cols[r] + 1}" for r in range(n)]
best_r, best_c = overall_best(g, cols)
out.append(f"{best_r + 1} {best_c + 1}")
print("\n".join(out))
