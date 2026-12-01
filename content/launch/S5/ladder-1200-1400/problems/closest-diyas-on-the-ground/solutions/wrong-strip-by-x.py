import sys

# Wrong: the divide and conquer is right except in the strip. It keeps the strip sorted by x
# (it never merges by y) and compares each diya only with the next 7 diyas of the strip.
# The "at most 7 neighbours" fact holds only for a strip sorted by y.
INF = float("inf")


def closest(pts):
    n = len(pts)
    if n <= 3:
        best = INF
        for i in range(n):
            for j in range(i + 1, n):
                dx = pts[i][0] - pts[j][0]
                dy = pts[i][1] - pts[j][1]
                best = min(best, dx * dx + dy * dy)
        return best
    mid = n // 2
    midx = pts[mid][0]
    best = min(closest(pts[:mid]), closest(pts[mid:]))
    strip = [p for p in pts if (p[0] - midx) ** 2 < best]
    for a in range(len(strip)):
        for b in range(a + 1, min(len(strip), a + 8)):
            dx = strip[b][0] - strip[a][0]
            dy = strip[b][1] - strip[a][1]
            best = min(best, dx * dx + dy * dy)
    return best


data = sys.stdin.buffer.read().split()
n = int(data[0])
pts = sorted((int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n))
print(closest(pts))
