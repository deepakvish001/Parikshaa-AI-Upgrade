import sys
import numpy as np


def meet_points(marks, is_race):
    # TODO: return (points, totals, champion)
    return np.zeros_like(marks), np.zeros(len(marks), dtype=np.int64), 0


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
