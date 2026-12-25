import sys


def kernel(cols, d):
    # a direction v with sum v[j] * cols[j] = 0 and largest |v[j]| = 1; there are more columns than kinds
    m = len(cols)
    rows = [[float(col[i]) for col in cols] for i in range(d)]
    free = list(range(m))
    pivots = []
    for step in range(d):
        size, r, c = 0.0, -1, -1
        for i in range(step, d):
            for j in free:
                if abs(rows[i][j]) > size:
                    size, r, c = abs(rows[i][j]), i, j
        if size < 1e-7:
            break
        rows[step], rows[r] = rows[r], rows[step]
        base = rows[step]
        free.remove(c)
        pivots.append(c)
        for i in range(step + 1, d):
            row = rows[i]
            f = row[c] / base[c]
            if f:
                for j in free:
                    row[j] -= f * base[j]
                row[c] = 0.0
    v = [0.0] * m
    v[free[0]] = 1.0
    for step in range(len(pivots) - 1, -1, -1):
        c = pivots[step]
        row = rows[step]
        v[c] = -(row[free[0]] + sum(row[j] * v[j] for j in pivots[step + 1:])) / row[c]
    top = max(map(abs, v))
    return [a / top for a in v]


def pick_boxes(boxes, d):
    # boxes[i][j]: beads of kind j + 1 in box i + 1. Return the numbers of the chosen boxes, from 1.
    total = [max(1, sum(kind)) for kind in zip(*boxes)]
    order = sorted(range(len(boxes)), key=lambda i: (-sum(b / a for a, b in zip(total, boxes[i])), i))
    return sorted(i + 1 for i in order[:(len(boxes) + d) // 2])
    full, empty = [], []
    held, x = [], []
    for i in range(len(boxes)):
        held.append(i)
        x.append(0.5)  # viz: box
        if len(held) <= d:
            continue
        v = kernel([boxes[j] for j in held], d)
        step = min((1 - a) / b if b > 0 else a / -b for a, b in zip(x, v) if b)
        keep, left = [], []
        for j, a, b in zip(held, x, v):
            a += step * b
            if a < 1e-12:
                empty.append(j)
            elif a > 1 - 1e-12:
                full.append(j)
            else:
                keep.append(j)
                left.append(a)
        held, x = keep, left
    small = full if len(full) <= len(empty) else empty
    return sorted(j + 1 for j in small + held)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, d = data[:2]
    boxes = [data[2 + i * d:2 + (i + 1) * d] for i in range(n)]
    chosen = pick_boxes(boxes, d)
    print(len(chosen))
    print(*chosen)


main()
