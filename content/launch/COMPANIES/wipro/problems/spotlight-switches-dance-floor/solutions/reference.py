import sys


def spot_walk(r, c, floor, sr, sc, way, t):
    # floor is a list of r strings of 0 and 1. Return (lamps_on, row, column).
    lamp = [[int(x) for x in line] for line in floor]
    row, col = sr - 1, sc - 1
    down = 1 if way[0] == "S" else -1
    right = 1 if way[1] == "E" else -1
    for _ in range(t):
        if not 0 <= row + down < r:
            down = -down
        if not 0 <= col + right < c:
            right = -right
        row += down
        col += right
        lamp[row][col] = 1 - lamp[row][col]  # viz: move
    return sum(map(sum, lamp)), row + 1, col + 1


def main():
    data = sys.stdin.read().split()
    r, c, t = int(data[0]), int(data[1]), int(data[2])
    sr, sc, way = int(data[3]), int(data[4]), data[5]
    print(*spot_walk(r, c, data[6:6 + r], sr, sc, way, t))


main()
