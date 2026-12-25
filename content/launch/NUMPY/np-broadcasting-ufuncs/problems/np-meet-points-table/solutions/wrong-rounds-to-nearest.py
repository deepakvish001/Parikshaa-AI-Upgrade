import sys
import numpy as np


def meet_points(marks, is_race):
    done = marks > 0
    longest = np.maximum.reduce(marks, axis=0)
    fastest = np.minimum.reduce(marks, axis=0, where=done, initial=10 ** 9)
    best = np.where(is_race, fastest, longest)
    top = np.where(is_race, best, marks)
    bottom = np.where(is_race, marks, best)
    points = np.zeros_like(marks)
    share = np.zeros(marks.shape)
    np.divide(1000 * top, bottom, out=share, where=done)
    points = np.rint(share).astype(np.int64)
    totals = np.add.reduce(points, axis=1)
    wins = np.count_nonzero(points == 1000, axis=1)
    key = totals * (marks.shape[1] + 1) + wins
    champion = int(np.argmax(key))
    return points, totals, champion


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    t = int(data[0])
    p = 1
    out = []
    for _ in range(t):
        a, e = int(data[p]), int(data[p + 1])
        p += 2
        is_race = data[p:p + e] == 1
        p += e
        marks = data[p:p + a * e].reshape(a, e).copy()
        p += a * e
        keep = (marks.copy(), is_race.copy())
        with np.errstate(divide="raise", invalid="raise"):
            points, totals, champion = meet_points(marks, is_race)
        if not (np.array_equal(marks, keep[0]) and np.array_equal(is_race, keep[1])):
            out.append("an input was changed")
        for row in points.tolist():
            out.append(" ".join(map(str, row)))
        out.append(" ".join(map(str, totals.tolist())))
        out.append(str(int(champion)))
    print("\n".join(out))


main()
