import sys


def is_mirrored(n, points):
    # points is a list of (x, y) pairs. Return True or False.
    seen = list(points)
    low = min(p[0] for p in points)
    high = max(p[0] for p in points)
    for i in range(n):
        x, y = points[i]
        if (low + high - x, y) not in seen:  # viz: check
            return False
    return True


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    points = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    print("YES" if is_mirrored(n, points) else "NO")


main()
