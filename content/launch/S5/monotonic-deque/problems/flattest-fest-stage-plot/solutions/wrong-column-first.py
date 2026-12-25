import sys
from collections import deque


def window_max(seq, w):
    # Maximum of every window of w consecutive values: a deque of indices, values falling.
    dq = deque()
    out = []
    for i, x in enumerate(seq):
        while dq and seq[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - w:
            dq.popleft()
        if i >= w - 1:
            out.append(seq[dq[0]])
    return out


def window_min(seq, w):
    # Minimum of every window of w consecutive values: a deque of indices, values rising.
    dq = deque()
    out = []
    for i, x in enumerate(seq):
        while dq and seq[dq[-1]] >= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - w:
            dq.popleft()
        if i >= w - 1:
            out.append(seq[dq[0]])
    return out


def row_first(h, a, b):
    # The max of an a x b block = the max over its a rows of (the max of b cells in that row).
    # Pass 1: window of b along every row. Pass 2: window of a down every column of pass 1.
    # Returns (spread, row, column) of the flattest plot, the first one in reading order on ties.
    rmax = [window_max(row, b) for row in h]
    rmin = [window_min(row, b) for row in h]
    cols = len(rmax[0])
    # pass 2 works on columns: colmax[c][r] is the max of the block with top-left corner (r, c)
    colmax = [window_max([rmax[r][c] for r in range(len(h))], a) for c in range(cols)]
    colmin = [window_min([rmin[r][c] for r in range(len(h))], a) for c in range(cols)]
    best, br, bc = -1, 0, 0
    for r in range(len(h) - a + 1):
        for c in range(cols):
            top = colmax[c][r]
            low = colmin[c][r]
            spread = top - low  # viz: plot
            if best == -1 or spread < best:
                best, br, bc = spread, r + 1, c + 1  # viz: better
    return best, br, bc


def flattest_plot(h, a, b):
    # Scans the map turned on its side, so ties go to the smallest column first.
    t = [list(col) for col in zip(*h)]
    spread, c, r = row_first(t, b, a)
    return spread, r, c


def main():
    data = sys.stdin.buffer.read().split()
    n, m, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    h = [[ch - 48 for ch in data[4 + r]] for r in range(n)]
    best, br, bc = flattest_plot(h, a, b)
    print(best, br, bc)


main()
