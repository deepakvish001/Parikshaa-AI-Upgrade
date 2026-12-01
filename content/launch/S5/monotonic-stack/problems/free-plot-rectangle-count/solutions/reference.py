import sys


def count_sites(grid, n, m):
    # h[c]: free cells going up from row r in column c. ends[c]: free rectangles whose bottom-right
    # cell is (r, c). With p = the nearest column left of c with h[p] < h[c] (or -1):
    #   ends[c] = h[c] * (c - p) + ends[p]
    # because every left edge after p allows heights 1..h[c], and every left edge at or before p
    # sees the same limit as the rectangles that end at p.
    h = [0] * m
    ends = [0] * m
    total = 0
    for r in range(n):
        row = grid[r]
        for c in range(m):
            h[c] = h[c] + 1 if row[c] == "." else 0
        st = []
        for c in range(m):
            hc = h[c]
            while st and h[st[-1]] >= hc:
                st.pop()
            p = st[-1] if st else -1
            ends[c] = hc * (c - p) + (ends[p] if p >= 0 else 0)  # viz: ends
            total += ends[c]
            st.append(c)
    return total


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    print(count_sites(data[2:2 + n], n, m))


main()
