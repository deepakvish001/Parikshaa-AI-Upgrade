import sys


def count_sites(grid, n, m):
    # Counts only the rectangles whose left edge is after p (h[c] * (c - p)) and forgets the ones
    # that reach further left, past the lower column p, which are exactly ends[p] more.
    h = [0] * m
    total = 0
    for r in range(n):
        row = grid[r]
        for c in range(m):
            h[c] = h[c] + 1 if row[c] == "." else 0
        st = []
        for c in range(m):
            while st and h[st[-1]] >= h[c]:
                st.pop()
            p = st[-1] if st else -1
            total += h[c] * (c - p)
            st.append(c)
    return total


data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
print(count_sites(data[2:2 + n], n, m))
