import sys


def road_shape(h, d):
    tight = [h[0]]
    for x in h[1:]:
        if x != tight[-1]:
            tight.append(x)
    crests = dips = 0
    for i in range(1, len(tight) - 1):
        a, b, c = tight[i - 1], tight[i], tight[i + 1]
        if b > a and b > c:
            crests += 1
        if b < a and b < c:
            dips += 1
    bends, last = 0, 0
    place, size, value = 1, -1, 0
    for i in range(1, len(h) - 1):
        # twice the height above the middle of its neighbours, turned round
        s = (h[i - 1] + h[i + 1]) - 2 * h[i]
        if s != 0:
            if last != 0 and (s > 0) != (last > 0):
                bends += 1
            last = s
        if abs(s) > size:
            place, size, value = i, abs(s), s
    return crests, dips, bends, place, value / (d * d)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), float(data[at + 1])
        at += 2
        h = [int(x) for x in data[at:at + n]]
        at += n
        print("%d %d %d %d %.9f" % road_shape(h, d))


main()
