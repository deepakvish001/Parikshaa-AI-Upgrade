import sys


def rings(bells):
    last = -1
    while True:
        times = []
        for first, gap in bells:
            if first > last:
                times.append(first)
            else:
                times.append(first + ((last - first) // gap + 1) * gap)
        last = min(times)
        yield last, times.count(last)


def main():
    words = sys.stdin.read().split()
    v = [int(w) for w in words]
    a, b, q = v[0], v[1], v[2]
    pos = 3
    lanes = []
    for size in (a, b):
        lanes.append(rings([(v[pos + 2 * i], v[pos + 2 * i + 1]) for i in range(size)]))
        pos += 2 * size
    for i in range(q):
        lane, k = v[pos + 2 * i], v[pos + 2 * i + 1]
        print(" ".join("%d:%d" % next(lanes[lane - 1]) for _ in range(k)))


main()
