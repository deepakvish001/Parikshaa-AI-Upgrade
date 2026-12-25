import sys


def thick_volume(boxes, k):
    # boxes[i] = (x1, y1, z1, x2, y2, z2). Return the volume inside at least k boxes.
    xs = sorted({b[0] for b in boxes} | {b[3] for b in boxes})
    zs = sorted({b[2] for b in boxes} | {b[5] for b in boxes})
    ends = []
    for b in boxes:
        ends.append((b[1], 1, b))
        ends.append((b[4], -1, b))
    ends.sort(key=lambda e: e[0])
    total = 0
    for z1, z2 in zip(zs, zs[1:]):
        slab = [(y, step, b[0], b[3]) for y, step, b in ends if b[2] <= z1 and z2 <= b[5]]
        area = 0
        for x1, x2 in zip(xs, xs[1:]):
            open_now, last, length = 0, 0, 0
            for y, step, left, right in slab:
                if left <= x1 and x2 <= right:
                    if open_now >= k:
                        length += y - last
                    open_now += step
                    last = y
            area += length * (x2 - x1)
        total += area * (z2 - z1)  # viz: slab
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k = data[0], data[1]
    boxes = [tuple(data[2 + 6 * i:8 + 6 * i]) for i in range(n)]
    print(thick_volume(boxes, k))


main()
