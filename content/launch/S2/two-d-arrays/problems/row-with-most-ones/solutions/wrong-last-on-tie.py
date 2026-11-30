import sys


# Wrong: counts each row, but keeps a row when its count is >= the best so far,
# so on a tie the LAST row with the biggest count is printed.
def row_with_most_ones(g):
    best, best_count = -1, 0
    for i in range(len(g)):
        ones = sum(g[i])
        if ones > 0 and ones >= best_count:
            best, best_count = i + 1, ones
    return best


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    g = []
    for i in range(n):
        g.append([int(x) for x in data[pos:pos + m]])
        pos += m
    out.append(str(row_with_most_ones(g)))
print("\n".join(out))
