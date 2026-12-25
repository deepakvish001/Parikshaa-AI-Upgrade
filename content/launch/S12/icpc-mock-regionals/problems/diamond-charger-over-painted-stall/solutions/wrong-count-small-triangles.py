import sys


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        cx, cy, r, x1, y1, x2, y2 = map(int, data[1 + 7 * c:8 + 7 * c])
        count = 0
        for i in range(max(x1, cx - r), min(x2, cx + r)):
            for j in range(max(y1, cy - r), min(y2, cy + r)):
                for dx, dy in ((3, 1), (3, 5), (1, 3), (5, 3)):
                    if abs(6 * i + dx - 6 * cx) + abs(6 * j + dy - 6 * cy) <= 6 * r:
                        count += 1
        print(count // 2)


main()
