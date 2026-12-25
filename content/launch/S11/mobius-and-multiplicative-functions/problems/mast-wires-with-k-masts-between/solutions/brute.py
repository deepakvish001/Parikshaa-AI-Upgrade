import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, m, k = data[1 + 3 * i:4 + 3 * i]
        points = [(x, y) for x in range(n) for y in range(m)]
        total = 0
        for i1, (ax, ay) in enumerate(points):
            for bx, by in points[i1 + 1:]:
                inside = 0
                for px, py in points:
                    cross = (bx - ax) * (py - ay) - (by - ay) * (px - ax)
                    dot = (px - ax) * (px - bx) + (py - ay) * (py - by)
                    if cross == 0 and dot < 0:
                        inside += 1
                if inside == k:
                    total += 1
        print(total % 1000000007)


main()
