import sys


def fewest_lit(a, b, board):
    # board is a list of strings of 0 and 1. Return the fewest lit lamps.
    rows_short = b <= a
    short, long_side = min(a, b), max(a, b)
    line = [0] * long_side
    for i, row in enumerate(board):
        for j, ch in enumerate(row):
            if ch == "1":
                if rows_short:
                    line[j % a] ^= 1 << (i % b)
                else:
                    line[i % b] ^= 1 << (j % a)
    ones = [0] * (1 << short)
    for x in range(1, 1 << short):
        ones[x] = ones[x >> 1] + (x & 1)
    cost = [min(c, short - c) for c in ones]
    best = short * long_side
    for flipped in range(1 << short):
        lit = sum([cost[flipped ^ x] for x in line])
        best = sum(bin(x).count("1") for x in line)
    return best


def main():
    data = sys.stdin.read().split()
    print(fewest_lit(int(data[2]), int(data[3]), data[4:]))


main()
