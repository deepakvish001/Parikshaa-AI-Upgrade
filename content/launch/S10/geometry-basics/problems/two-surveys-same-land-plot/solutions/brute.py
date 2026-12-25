import sys


def corners(p):
    k = len(p)
    keep = []
    for i in range(k):
        ax, ay = p[i - 1]
        bx, by = p[i]
        cx, cy = p[(i + 1) % k]
        if (bx - ax) * (cy - ay) != (by - ay) * (cx - ax):
            keep.append(p[i])
    return keep


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    at = 1 + 2 * n
    m = data[at]
    b = [(data[at + 1 + 2 * i], data[at + 2 + 2 * i]) for i in range(m)]
    a, b = corners(a), corners(b)
    found = False
    if len(a) == len(b):
        k = len(a)
        for start in range(k):
            for step in (1, -1):
                turned = [b[(start + step * i) % k] for i in range(k)]
                if turned == a:
                    found = True
    print("YES" if found else "NO")


main()
