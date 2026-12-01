import sys

sys.setrecursionlimit(10000)


def count_cells(pos, placed, hall, m, seat):
    # Slow: one seat at a time, and no capacity prune. It walks every valid partial seating
    # to the last seat, even when the students left can no longer fit.
    r, c = len(hall), len(hall[0])
    if pos == r * c:
        return 1 if placed == m else 0
    i, j = divmod(pos, c)
    total = count_cells(pos + 1, placed, hall, m, seat)  # seat (i, j) stays empty
    if placed < m and hall[i][j] == ".":
        left_ok = not (j > 0 and seat[i][j - 1])
        front_ok = not (i > 0 and ((j > 0 and seat[i - 1][j - 1]) or (j + 1 < c and seat[i - 1][j + 1])))
        if left_ok and front_ok:
            seat[i][j] = True
            total += count_cells(pos + 1, placed + 1, hall, m, seat)
            seat[i][j] = False
    return total


def count_seatings(hall, m):
    seat = [[False] * len(hall[0]) for _ in hall]
    return count_cells(0, 0, hall, m, seat)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        r, m = int(data[pos]), int(data[pos + 2])
        hall = data[pos + 3:pos + 3 + r]
        pos += 3 + r
        out.append(str(count_seatings(hall, m)))
    sys.stdout.write("\n".join(out) + "\n")


main()
