import sys


def find_seat(R, C, k):
    # Return (row, column) of ticket k, counted from 1.
    low, high = 0, (min(R, C) - 1) // 2
    while low < high:
        mid = (low + high + 1) // 2
        if R * C - (R - 2 * mid) * (C - 2 * mid) <= k:
            low = mid
        else:
            high = mid - 1
    d = low
    h, w = R - 2 * d, C - 2 * d
    t = k - (R * C - h * w) - 1  # viz: ring
    if h == 1:
        return d + 1, d + t + 1
    if w == 1:
        return d + t + 1, d + 1
    turned = d % 2 == 1
    if turned:
        h, w = w, h
    if t < w:
        r, c = 0, t
    elif t < w + h - 1:
        r, c = t - w + 1, w - 1
    elif t < 2 * w + h - 2:
        r, c = h - 1, 2 * w + h - 3 - t
    else:
        r, c = 2 * w + 2 * h - 4 - t, 0
    if turned:
        r, c = c, r
    return d + r + 1, d + c + 1


def main():
    data = sys.stdin.read().split()
    R, C, q = map(int, data[:3])
    out = []
    for x in data[3:]:
        row, col = find_seat(R, C, int(x))
        out.append(f"{row} {col}")
    print("\n".join(out))


main()
