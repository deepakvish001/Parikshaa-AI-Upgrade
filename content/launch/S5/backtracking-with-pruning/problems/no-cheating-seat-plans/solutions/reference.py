import sys

sys.setrecursionlimit(10000)


def count_rows(i, prev, left, masks, rest):
    # Base case: every student has a seat, and the rows from i on stay empty: one placement.
    if left == 0:
        return 1  # viz: done
    # Capacity prune: even the fullest rows from i to the end cannot seat everyone left.
    if left > rest[i]:
        return 0  # viz: cut
    total = 0
    for row in masks[i]:
        need = bin(row).count("1")
        if need > left:
            continue
        # No student diagonally behind a student of the row in front.
        if (row << 1) & prev or (row >> 1) & prev:
            continue
        sub = count_rows(i + 1, row, left - need, masks, rest)  # viz: try
        total += sub
    return total


def count_seatings(hall, m):
    r, c = len(hall), len(hall[0])
    masks = []
    for line in hall:
        broken = 0
        for j in range(c):
            if line[j] == "#":
                broken |= 1 << j
        # Good rows: no two students side by side (row & (row >> 1) == 0), nobody on a broken seat.
        masks.append([row for row in range(1 << c) if row & (row >> 1) == 0 and row & broken == 0])
    # rest[i] = the most students rows i..r-1 can hold if every row is as full as it can be on its own.
    rest = [0] * (r + 1)
    for i in range(r - 1, -1, -1):
        rest[i] = rest[i + 1] + max(bin(row).count("1") for row in masks[i])
    return count_rows(0, 0, m, masks, rest)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        r, c, m = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        hall = data[pos + 3:pos + 3 + r]
        pos += 3 + r
        out.append(str(count_seatings(hall, m)))
    sys.stdout.write("\n".join(out) + "\n")


main()
