import sys


def walk(h, w, s, R):
    w = list(w)
    grows = any(v != 0 and abs(v - s * a * v) > abs(v) for a, v in zip(h, w))
    steps = 0
    while True:
        for i, v in enumerate(w):
            if abs(v) >= R:
                return steps, i
        if not grows:
            return -1, -1
        w = [v - s * (a * v) for a, v in zip(h, w)]
        steps += 1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, s, R = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        h = [float(x) for x in data[at:at + d]]
        at += d
        w = [float(x) for x in data[at:at + d]]
        at += d
        print("%d %d" % walk(h, w, s, R))


main()
