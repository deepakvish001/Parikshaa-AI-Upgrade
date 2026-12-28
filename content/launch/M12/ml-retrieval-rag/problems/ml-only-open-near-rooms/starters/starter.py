import sys
import numpy as np


def near_rooms(notes, rooms, asks, probe, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, r, q, probe, k = (int(x) for x in data[at:at + 6])
        at += 6
        points = []
        for count in (n, r, q):
            points.append(data[at:at + count * d].reshape(count, d).copy())
            at += count * d
        given, read, catch = near_rooms(points[0], points[1], points[2], probe, k)
        for i in range(q):
            out.append("%d %d %s" % (read[i], catch[i], " ".join(map(str, given[i].tolist()))))
        out.append("%.6f %.6f" % (np.mean(read / n), np.mean(catch / k)))
    print("\n".join(out))


main()
