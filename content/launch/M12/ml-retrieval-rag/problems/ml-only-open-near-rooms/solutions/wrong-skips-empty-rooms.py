import sys
import numpy as np


def near_rooms(notes, rooms, asks, probe, k):
    def gaps(a, b):
        return (a * a).sum(axis=1)[:, None] + (b * b).sum(axis=1)[None, :] - 2 * (a @ b.T)

    home = np.argmin(gaps(notes, rooms), axis=1)
    to_rooms = gaps(asks, rooms)
    to_rooms[:, np.bincount(home, minlength=len(rooms)) == 0] += 10 ** 9
    near = np.argsort(to_rooms, axis=1, kind="stable")[:, :probe]
    opened = np.zeros((len(asks), len(rooms)), dtype=bool)
    np.put_along_axis(opened, near, True, axis=1)
    can = opened[:, home]
    far = gaps(asks, notes)
    true = np.argsort(far, axis=1, kind="stable")[:, :k]
    given = np.argsort(np.where(can, far, far.max() + 1), axis=1, kind="stable")[:, :k]
    given = np.where(np.take_along_axis(can, given, axis=1), given, -1)
    catch = np.take_along_axis(can, true, axis=1).sum(axis=1)
    return given, can.sum(axis=1), catch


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
