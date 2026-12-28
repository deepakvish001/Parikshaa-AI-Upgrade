import sys


def inside(v, top):
    if v < 0:
        return 0.0
    if v > top:
        return float(top)
    return v


def one_box(p, q, r, s, have, want, width, height):
    if have == "corners":
        left, up, right, down = p, q, r, s
    elif have == "centre":
        left, right = p - r / 2, p + r / 2
        up, down = q - s / 2, q + s / 2
    else:
        left, up, right, down = p, q, p + r, q + s
    left, right = inside(left, width), inside(right, width)
    up, down = inside(up, height), inside(down, height)
    if right <= left or down <= up:
        return (0, 0, 0, 0, 0)
    if want == "corners":
        return (left, up, right, down, 1)
    if want == "centre":
        return ((left + right) / 2, (up + down) / 2, right - left, down - up, 1)
    return (left, up, right - left, down - up, 1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, have, want = int(data[at]), data[at + 1], data[at + 2]
        width, height = int(data[at + 3]), int(data[at + 4])
        at += 5
        for _ in range(n):
            p, q, r, s = [float(x) for x in data[at:at + 4]]
            at += 4
            print("%.4f %.4f %.4f %.4f %d" % one_box(p, q, r, s, have, want, width, height))


main()
