import sys

tri = []
last = 0


# Wrong: at the bottom it counts the path when left_over <= 0, that is when the sum is at
# least S, instead of exactly S. Paths that go past the target are counted too.
def ways(row, col, need):
    left_over = need - tri[row][col]
    if row == last:
        return 1 if left_over <= 0 else 0
    return ways(row + 1, col, left_over) + ways(row + 1, col + 1, left_over)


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
    print("\n".join(out))


main()
