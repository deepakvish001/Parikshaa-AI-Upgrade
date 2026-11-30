import sys

tri = []
last = 0


def ways(row, col, need):
    # need is what the numbers from this cell to the bottom must add up to.
    left_over = need - tri[row][col]
    # Base case: the bottom row. The path ends here, so it counts only if nothing is left over.
    if row == last:
        found = 1 if left_over == 0 else 0  # viz: leaf
        return found
    # Leap of faith: each call counts the paths from one lower neighbour that use up left_over.
    down_left = ways(row + 1, col, left_over)
    down_right = ways(row + 1, col + 1, left_over)
    total = down_left + down_right  # viz: combine
    return total


def main():
    global tri, last
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        r, s = int(data[pos]), int(data[pos + 1])
        pos += 2
        tri = []
        for i in range(1, r + 1):
            tri.append([int(x) for x in data[pos:pos + i]])
            pos += i
        last = r - 1
        out.append(str(ways(0, 0, s)))
    sys.stdout.write("\n".join(out) + "\n")


main()
