import sys


def why_stop(piles, total, max_depth, min_rows, min_part, min_fall):
    out = []
    for depth, rows, left_rows, mix, left_mix, right_mix in piles:
        right_rows = rows - left_rows
        fall = (rows * mix - left_rows * left_mix - right_rows * right_mix) / total
        if mix == 0:
            why = 1
        elif depth >= max_depth:
            why = 2
        elif rows < min_rows:
            why = 3
        elif left_rows < min_part or right_rows < min_part:
            why = 4
        elif fall < min_fall - 1e-9:
            why = 5
        else:
            why = 0
        out.append((why, fall))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, total, max_depth, min_rows, min_part = (int(v) for v in data[at:at + 5])
        min_fall = float(data[at + 5])
        at += 6
        piles = []
        for _ in range(m):
            piles.append(tuple(int(v) for v in data[at:at + 3]) + tuple(float(v) for v in data[at + 3:at + 6]))
            at += 6
        for why, fall in why_stop(piles, total, max_depth, min_rows, min_part, min_fall):
            print("%d %.6f" % (why, fall))


main()
