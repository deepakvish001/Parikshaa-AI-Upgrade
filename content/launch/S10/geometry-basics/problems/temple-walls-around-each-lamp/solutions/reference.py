import sys


def side(wall, px, py):
    # 1 strictly inside, 0 on the wall, -1 outside; the wall is anticlockwise
    xs, ys = wall
    ox, oy = xs[0], ys[0]
    qx, qy = px - ox, py - oy
    low, high = 1, len(xs) - 1
    if (xs[1] - ox) * qy - (ys[1] - oy) * qx < 0 or (xs[high] - ox) * qy - (ys[high] - oy) * qx > 0:
        return -1
    high -= 1
    while low < high:
        mid = (low + high + 1) // 2
        if (xs[mid] - ox) * qy - (ys[mid] - oy) * qx >= 0:
            low = mid
        else:
            high = mid - 1
    ax, ay, bx, by = xs[low], ys[low], xs[low + 1], ys[low + 1]
    turn = (bx - ax) * (py - ay) - (by - ay) * (px - ax)
    if turn <= 0:
        return 0 if turn == 0 else -1
    if low == 1 and (xs[1] - ox) * qy == (ys[1] - oy) * qx:
        return 0
    if low == len(xs) - 2 and (xs[-1] - ox) * qy == (ys[-1] - oy) * qx:
        return 0
    return 1


def walls_around(sizes, x, y, px, py):
    # Return a list with the answer for every place.
    walls = []
    start = 0
    for s in sizes:
        xs, ys = x[start : start + s], y[start : start + s]
        start += s
        area = sum(xs[i - 1] * ys[i] - ys[i - 1] * xs[i] for i in range(s))
        if area < 0:
            xs, ys = xs[::-1], ys[::-1]
        walls.append((abs(area), xs, ys))
    walls.sort(key=lambda w: -w[0])
    walls = [(w[1], w[2]) for w in walls]
    answers = []
    for a, b in zip(px, py):
        low, high = 0, len(walls)
        while low < high:
            mid = (low + high) // 2
            if side(walls[mid], a, b) == 1:
                low = mid + 1
            else:
                high = mid
        if low < len(walls) and side(walls[low], a, b) == 0:
            answers.append(-1)
        else:
            answers.append(low)  # viz: lamp
    return answers


def main():
    d = iter(map(int, sys.stdin.read().split()))
    sizes, x, y = [], [], []
    for _ in range(next(d)):
        sizes.append(next(d))
        for _ in range(sizes[-1]):
            x.append(next(d))
            y.append(next(d))
    px, py = [], []
    for _ in range(next(d)):
        px.append(next(d))
        py.append(next(d))
    print(*walls_around(sizes, x, y, px, py))


main()
