import sys


def twice(points):
    return abs(sum(ax * by - bx * ay for (ax, ay), (bx, by) in zip(points, points[1:] + points[:1])))


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    posts = [(int(data[2 * i + 2]), int(data[2 * i + 3])) for i in range(n)]
    found = 0
    for i in range(n):
        for j in range(i + 1, n):
            first = posts[i:j + 1]
            second = posts[j:] + posts[:i + 1]
            if twice(first) >= k and twice(second) >= k:
                found += 1
    print(found)


main()
