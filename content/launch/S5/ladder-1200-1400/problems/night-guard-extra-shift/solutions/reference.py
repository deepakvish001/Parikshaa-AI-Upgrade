import sys
from bisect import bisect_right


def merge_shifts(shifts):
    # Sort by start and glue overlapping or touching shifts: disjoint covered blocks [s, e).
    blocks = []
    for a, b in sorted(shifts):
        if blocks and a <= blocks[-1][1]:
            if b > blocks[-1][1]:
                blocks[-1][1] = b
        else:
            blocks.append([a, b])
    return blocks


def best_cover(shifts, T, D):
    blocks = merge_shifts(shifts)
    starts = [s for s, e in blocks]
    pre = [0]  # pre[k]: covered minutes in the first k blocks
    for s, e in blocks:
        pre.append(pre[-1] + e - s)

    def covered_before(p):
        # covered minutes in [0, p)
        k = bisect_right(starts, p)  # blocks that start at or before p
        if k == 0:
            return 0
        s, e = blocks[k - 1]
        return pre[k - 1] + min(e, p) - s

    # The covered part of a window [x, x + D) is smallest at x = 0, x = T - D, at the end of a
    # block, or where the window's end meets the start of a block.
    cand = {0, T - D}
    for s, e in blocks:
        if e <= T - D:
            cand.add(e)
        if s - D >= 0:
            cand.add(s - D)
    least = D
    for x in sorted(cand):
        inside = covered_before(x + D) - covered_before(x)
        least = min(least, inside)  # viz: window
    return pre[-1] + D - least


def main():
    data = sys.stdin.buffer.read().split()
    n, T, D = int(data[0]), int(data[1]), int(data[2])
    shifts = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    print(best_cover(shifts, T, D))


main()
