import sys

INF = float("inf")


def closest(pts):
    # pts is sorted by x. Returns (smallest squared distance inside pts, pts sorted by y).
    n = len(pts)
    if n <= 3:
        best = INF
        for i in range(n):
            for j in range(i + 1, n):
                dx = pts[i][0] - pts[j][0]
                dy = pts[i][1] - pts[j][1]
                best = min(best, dx * dx + dy * dy)
        return best, sorted(pts, key=lambda p: p[1])  # viz: base
    mid = n // 2
    midx = pts[mid][0]  # the dividing line x = midx
    bl, left = closest(pts[:mid])
    br, right = closest(pts[mid:])
    best = min(bl, br)
    # Merge the two halves by y (as in merge sort).
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i][1] <= right[j][1]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    # A closer pair across the line must have both diyas within sqrt(best) of the line.
    strip = [p for p in merged if (p[0] - midx) ** 2 < best]
    for a in range(len(strip)):
        for b in range(a + 1, len(strip)):
            dy = strip[b][1] - strip[a][1]
            if dy * dy >= best:
                break  # sorted by y: every later diya is even farther up
            dx = strip[b][0] - strip[a][0]
            best = min(best, dx * dx + dy * dy)
    return best, merged  # viz: combine


def closest_pair(pts):
    pts = sorted(pts)
    return closest(pts)[0]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    pts = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    sys.stdout.write(str(closest_pair(pts)) + "\n")


main()
